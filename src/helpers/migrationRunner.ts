import { Database } from 'sqlite3';
import * as fs from 'fs';
import * as path from 'path';

interface Migration {
  id: number;
  name: string;
  run: (db: Database) => Promise<void>;
}

async function loadMigrations(): Promise<Migration[]> {
  const migrationsDir = path.join(__dirname, 'migrations');
  const migrations: Migration[] = [];
  
  if (!fs.existsSync(migrationsDir)) {
    console.log('No migrations directory found');
    return migrations;
  }

  const files = fs.readdirSync(migrationsDir)
    .filter(file => file.endsWith('.js') || file.endsWith('.ts'))
    .filter(file => file.match(/^\d{3}_/)) // Match files starting with 3 digits and underscore
    .sort();

  for (const file of files) {
    try {
      const filePath = path.join(migrationsDir, file);
      const module = require(filePath);
      
      // Extract migration ID from filename (first 3 digits)
      const idMatch = file.match(/^(\d{3})_/);
      if (!idMatch) continue;
      
      const id = parseInt(idMatch[1], 10);
      const name = file.replace(/\.(js|ts)$/, '');
      
      // Look for the migration function (should be named runMigrationXXX)
      const functionName = `runMigration${idMatch[1]}`;
      if (module[functionName] && typeof module[functionName] === 'function') {
        migrations.push({
          id,
          name,
          run: module[functionName]
        });
        console.log(`Loaded migration: ${name}`);
      } else {
        console.warn(`Migration file ${file} does not export function ${functionName}`);
      }
    } catch (error) {
      console.error(`Failed to load migration ${file}:`, error);
    }
  }

  return migrations.sort((a, b) => a.id - b.id);
}

export async function runMigrations(db: Database): Promise<void> {
  console.log('Starting database migrations...');
  
  // Create migrations table if it doesn't exist
  await new Promise<void>((resolve, reject) => {
    db.run(`
      CREATE TABLE IF NOT EXISTS migrations (
        id INTEGER PRIMARY KEY,
        name TEXT UNIQUE,
        executed_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) {
        console.error('Error creating migrations table:', err);
        reject(err);
      } else {
        console.log('Migrations table ready');
        resolve();
      }
    });
  });

  // Load migrations dynamically
  const migrations = await loadMigrations();
  
  if (migrations.length === 0) {
    console.log('No migrations found');
    return;
  }

  // Get executed migrations
  const executedMigrations = await new Promise<number[]>((resolve, reject) => {
    db.all(`SELECT id FROM migrations ORDER BY id`, (err, rows: any[]) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows.map(row => row.id));
      }
    });
  });

  // Run pending migrations
  for (const migration of migrations) {
    if (!executedMigrations.includes(migration.id)) {
      try {
        console.log(`Running migration ${migration.id}: ${migration.name}`);
        await migration.run(db);
        
        // Record migration as executed
        await new Promise<void>((resolve, reject) => {
          db.run(`INSERT INTO migrations (id, name) VALUES (?, ?)`, 
            [migration.id, migration.name], (err) => {
            if (err) {
              reject(err);
            } else {
              console.log(`Migration ${migration.id} completed successfully`);
              resolve();
            }
          });
        });
      } catch (error) {
        console.error(`Migration ${migration.id} failed:`, error);
        throw error;
      }
    } else {
      console.log(`Migration ${migration.id} already executed, skipping`);
    }
  }

  console.log('All migrations completed');
}