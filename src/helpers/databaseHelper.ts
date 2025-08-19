import { Database } from 'sqlite3';
import { runMigrations } from './migrationRunner';

const db = new Database('sipa.db');

// Enable foreign key constraints
db.run("PRAGMA foreign_keys = ON");

// Initialize database
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT,
      last_login DATETIME
    )
  `, (err) => {
    if (err) console.error('Error creating users table:', err);
    else console.log('Users table created successfully');
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS patients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullname TEXT,
      nickname TEXT,
      birthdate DATE,
      prefix INTEGER,
      phone_number TEXT
    )
  `, (err) => {
    if (err) console.error('Error creating patients table:', err);
    else console.log('Patients table created successfully');
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS guardians (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullname TEXT,
      occupation TEXT,
      phone_number TEXT
    )
  `, (err) => {
    if (err) console.error('Error creating guardians table:', err);
    else console.log('Guardians table created successfully');
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS patient_guardian (
      patient_id INTEGER,
      guardian_id INTEGER,
      relation TEXT,
      PRIMARY KEY(patient_id, guardian_id),
      FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
      FOREIGN KEY (guardian_id) REFERENCES guardians(id) ON DELETE CASCADE
    )
  `, (err) => {
    if (err) console.error('Error creating patient_guardian table:', err);
    else console.log('Patient_guardian table created successfully');
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS patient_histories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_id INTEGER,
      symptoms TEXT,
      diagnosis TEXT,
      treatment TEXT,
      FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
    )
  `, (err) => {
    if (err) console.error('Error creating patient_histories table:', err);
    else console.log('Patient_histories table created successfully');
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS user_roles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) console.error('Error creating user_roles table:', err);
    else console.log('User_roles table created successfully');
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS permissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      description TEXT,
      resource TEXT,
      action TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) console.error('Error creating permissions table:', err);
    else console.log('Permissions table created successfully');
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS role_permissions (
      role_id INTEGER NOT NULL,
      permission_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY(role_id, permission_id),
      FOREIGN KEY (role_id) REFERENCES user_roles(id) ON DELETE CASCADE,
      FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
    )
  `, (err) => {
    if (err) console.error('Error creating role_permissions table:', err);
    else console.log('Role_permissions junction table created successfully');
  });
});

// Run migrations after initial table creation
setTimeout(async () => {
  try {
    await runMigrations(db);
  } catch (error) {
    console.error('Migration failed:', error);
  }
}, 1000); // Small delay to ensure tables are created first

export default db;