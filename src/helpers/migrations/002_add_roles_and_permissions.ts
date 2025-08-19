import { Database } from 'sqlite3';

export function runMigration002(db: Database): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log('Running migration 002: Add role_id to users and create default roles');
    
    db.serialize(() => {
      // Check if the role_id column already exists in users table
      db.all(`PRAGMA table_info(users)`, (err, columns: any[]) => {
        if (err) {
          reject(err);
          return;
        }

        // Check if role_id column exists
        const hasRoleId = columns.some(col => col.name === 'role_id');
        
        if (!hasRoleId) {
          // Add the role_id column to users table
          db.run(`ALTER TABLE users ADD COLUMN role_id INTEGER REFERENCES user_roles(id)`, (err) => {
            if (err) {
              console.error('Error adding role_id column:', err);
              reject(err);
              return;
            }
            
            console.log('Successfully added role_id column to users table');
            
            // Insert default roles
            const defaultRoles = [
              { name: 'admin', description: 'Administrator with full access to all features' },
              { name: 'doctor', description: 'Medical professional with access to patient records' },
              { name: 'nurse', description: 'Nursing staff with limited patient access' },
              { name: 'receptionist', description: 'Front desk staff with basic patient management' }
            ];
            
            let insertedCount = 0;
            
            defaultRoles.forEach((role) => {
              db.run(`INSERT OR IGNORE INTO user_roles (name, description) VALUES (?, ?)`, 
                [role.name, role.description], (err) => {
                if (err) {
                  console.error(`Error inserting role ${role.name}:`, err);
                  reject(err);
                  return;
                }
                
                insertedCount++;
                console.log(`Inserted role: ${role.name}`);
                
                if (insertedCount === defaultRoles.length) {
                  // Set existing users to admin role by default
                  db.get(`SELECT id FROM user_roles WHERE name = 'admin'`, (err, adminRole: any) => {
                    if (err) {
                      reject(err);
                      return;
                    }
                    
                    if (adminRole) {
                      db.run(`UPDATE users SET role_id = ? WHERE role_id IS NULL`, [adminRole.id], (err) => {
                        if (err) {
                          console.error('Error setting default role for existing users:', err);
                          reject(err);
                        } else {
                          console.log('Set default admin role for existing users');
                          console.log('Migration 002 completed successfully');
                          resolve();
                        }
                      });
                    } else {
                      console.log('Admin role not found, but migration completed');
                      resolve();
                    }
                  });
                }
              });
            });
          });
        } else {
          console.log('role_id column already exists, skipping migration');
          resolve();
        }
      });
    });
  });
}