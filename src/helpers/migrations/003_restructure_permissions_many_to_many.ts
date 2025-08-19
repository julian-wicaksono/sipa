import { Database } from 'sqlite3';

export function runMigration003(db: Database): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log('Running migration 003: Restructure permissions to many-to-many relationship');
    
    db.serialize(() => {
      // Check if the old role_permissions table exists and has the old structure
      db.all(`PRAGMA table_info(role_permissions)`, (err, columns: any[]) => {
        if (err) {
          reject(err);
          return;
        }

        // Check if this is the old structure (has permission TEXT column)
        const hasOldStructure = columns.some(col => col.name === 'permission' && col.type === 'TEXT');
        
        if (hasOldStructure) {
          console.log('Found old permission structure, migrating to many-to-many...');
          
          // Step 1: Create temporary table to backup old data
          db.run(`CREATE TEMPORARY TABLE temp_role_permissions AS SELECT * FROM role_permissions`, (err) => {
            if (err) {
              reject(err);
              return;
            }
            
            // Step 2: Drop old role_permissions table
            db.run(`DROP TABLE role_permissions`, (err) => {
              if (err) {
                reject(err);
                return;
              }
              
              // Step 3: Create new role_permissions junction table (already created by databaseHelper)
              // Step 4: Insert default permissions into permissions table
              const defaultPermissions = [
                { name: 'manage_users', description: 'Create, read, update, and delete users', resource: 'users', action: 'manage' },
                { name: 'view_users', description: 'View user information', resource: 'users', action: 'read' },
                { name: 'create_users', description: 'Create new users', resource: 'users', action: 'create' },
                { name: 'edit_users', description: 'Edit user information', resource: 'users', action: 'update' },
                { name: 'delete_users', description: 'Delete users', resource: 'users', action: 'delete' },
                
                { name: 'manage_patients', description: 'Full access to patient records', resource: 'patients', action: 'manage' },
                { name: 'view_patients', description: 'View patient information', resource: 'patients', action: 'read' },
                { name: 'create_patients', description: 'Create new patient records', resource: 'patients', action: 'create' },
                { name: 'edit_patients', description: 'Edit patient information', resource: 'patients', action: 'update' },
                { name: 'delete_patients', description: 'Delete patient records', resource: 'patients', action: 'delete' },
                
                { name: 'manage_roles', description: 'Create and manage user roles', resource: 'roles', action: 'manage' },
                { name: 'view_roles', description: 'View role information', resource: 'roles', action: 'read' },
                
                { name: 'manage_guardians', description: 'Manage patient guardians', resource: 'guardians', action: 'manage' },
                { name: 'view_guardians', description: 'View guardian information', resource: 'guardians', action: 'read' },
                
                { name: 'manage_history', description: 'Manage patient medical history', resource: 'history', action: 'manage' },
                { name: 'view_history', description: 'View patient medical history', resource: 'history', action: 'read' },
                { name: 'create_history', description: 'Add medical history records', resource: 'history', action: 'create' },
                { name: 'edit_history', description: 'Edit medical history records', resource: 'history', action: 'update' },
                { name: 'delete_history', description: 'Delete medical history records', resource: 'history', action: 'delete' }
              ];
              
              let insertedPermissions = 0;
              const permissionMap = new Map<string, number>(); // name -> id mapping
              
              defaultPermissions.forEach((perm) => {
                db.run(`INSERT OR IGNORE INTO permissions (name, description, resource, action) VALUES (?, ?, ?, ?)`,
                  [perm.name, perm.description, perm.resource, perm.action], function(err) {
                  if (err) {
                    console.error(`Error inserting permission ${perm.name}:`, err);
                    reject(err);
                    return;
                  }
                  
                  // Get the ID of the inserted/existing permission
                  db.get(`SELECT id FROM permissions WHERE name = ?`, [perm.name], (err, row: any) => {
                    if (err) {
                      reject(err);
                      return;
                    }
                    
                    if (row) {
                      permissionMap.set(perm.name, row.id);
                    }
                    
                    insertedPermissions++;
                    console.log(`Inserted/found permission: ${perm.name} (ID: ${row?.id})`);
                    
                    if (insertedPermissions === defaultPermissions.length) {
                      // Step 5: Migrate old role-permission relationships
                      db.get(`SELECT id FROM user_roles WHERE name = 'admin'`, (err, adminRole: any) => {
                        if (err) {
                          reject(err);
                          return;
                        }
                        
                        if (adminRole) {
                          // Give admin role all permissions
                          const adminPermissions = Array.from(permissionMap.values());
                          let assignedPermissions = 0;
                          
                          adminPermissions.forEach((permissionId) => {
                            db.run(`INSERT OR IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)`,
                              [adminRole.id, permissionId], (err) => {
                              if (err) {
                                console.error(`Error assigning permission ${permissionId} to admin:`, err);
                                reject(err);
                                return;
                              }
                              
                              assignedPermissions++;
                              if (assignedPermissions === adminPermissions.length) {
                                console.log('Successfully migrated to many-to-many permission structure');
                                
                                // Give doctor role patient-related permissions
                                db.get(`SELECT id FROM user_roles WHERE name = 'doctor'`, (err, doctorRole: any) => {
                                  if (err) {
                                    reject(err);
                                    return;
                                  }
                                  
                                  if (doctorRole) {
                                    const doctorPermissionNames = [
                                      'view_patients', 'create_patients', 'edit_patients',
                                      'view_guardians', 'manage_guardians',
                                      'view_history', 'create_history', 'edit_history'
                                    ];
                                    
                                    let doctorAssigned = 0;
                                    doctorPermissionNames.forEach((permName) => {
                                      const permId = permissionMap.get(permName);
                                      if (permId) {
                                        db.run(`INSERT OR IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)`,
                                          [doctorRole.id, permId], (err) => {
                                          if (err) {
                                            console.error(`Error assigning permission to doctor:`, err);
                                          }
                                          doctorAssigned++;
                                          if (doctorAssigned === doctorPermissionNames.length) {
                                            console.log('Assigned permissions to doctor role');
                                            resolve();
                                          }
                                        });
                                      } else {
                                        doctorAssigned++;
                                        if (doctorAssigned === doctorPermissionNames.length) {
                                          resolve();
                                        }
                                      }
                                    });
                                  } else {
                                    resolve();
                                  }
                                });
                              }
                            });
                          });
                        } else {
                          console.log('Admin role not found, skipping permission assignment');
                          resolve();
                        }
                      });
                    }
                  });
                });
              });
            });
          });
        } else {
          console.log('Permission structure already updated to many-to-many, skipping migration');
          resolve();
        }
      });
    });
  });
}