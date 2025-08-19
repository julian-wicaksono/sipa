import db from '../helpers/databaseHelper';
import { 
  Permission, 
  PERMISSIONS 
} from '../types/permissionTypes';

export class PermissionService {
  
  // Get all permissions
  static getAllPermissions(): Promise<Permission[]> {
    return new Promise((resolve, reject) => {
      db.all(`SELECT * FROM permissions ORDER BY name`, (err, rows: any[]) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows as Permission[]);
        }
      });
    });
  }

  // Get permission by ID
  static getPermissionById(permissionId: number): Promise<Permission | null> {
    return new Promise((resolve, reject) => {
      db.get(`SELECT * FROM permissions WHERE id = ?`, [permissionId], (err, row: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(row as Permission || null);
        }
      });
    });
  }

  // Get permission by name
  static getPermissionByName(name: string): Promise<Permission | null> {
    return new Promise((resolve, reject) => {
      db.get(`SELECT * FROM permissions WHERE name = ?`, [name], (err, row: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(row as Permission || null);
        }
      });
    });
  }

  // Check if user has permission
  static async hasPermission(
    userId: number, 
    permissionName: string
  ): Promise<boolean> {
    try {
      // We need to import RoleService here to avoid circular dependency
      const { RoleService } = await import('./roleService');
      const user = await RoleService.getUserWithRole(userId);
      if (!user || !user.role_id) {
        return false;
      }

      return new Promise((resolve, reject) => {
        const query = `
          SELECT COUNT(*) as count 
          FROM role_permissions rp
          INNER JOIN permissions p ON rp.permission_id = p.id
          WHERE rp.role_id = ? AND p.name = ?
        `;
        
        db.get(query, [user.role_id, permissionName], (err, row: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(row.count > 0);
          }
        });
      });
    } catch (error) {
      return false;
    }
  }

  // Check if user has permission by resource and action
  static async hasPermissionByResourceAction(
    userId: number, 
    resource: string, 
    action: string
  ): Promise<boolean> {
    try {
      // We need to import RoleService here to avoid circular dependency
      const { RoleService } = await import('./roleService');
      const user = await RoleService.getUserWithRole(userId);
      if (!user || !user.role_id) {
        return false;
      }

      return new Promise((resolve, reject) => {
        const query = `
          SELECT COUNT(*) as count 
          FROM role_permissions rp
          INNER JOIN permissions p ON rp.permission_id = p.id
          WHERE rp.role_id = ? AND p.resource = ? AND p.action = ?
        `;
        
        db.get(query, [user.role_id, resource, action], (err, row: any) => {
          if (err) {
            reject(err);
          } else {
            resolve(row.count > 0);
          }
        });
      });
    } catch (error) {
      return false;
    }
  }

  // Create new permission
  static createPermission(
    name: string, 
    description?: string, 
    resource?: string, 
    action?: string
  ): Promise<number> {
    return new Promise((resolve, reject) => {
      db.run(`INSERT INTO permissions (name, description, resource, action) VALUES (?, ?, ?, ?)`, 
        [name, description, resource, action], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve(this.lastID);
        }
      });
    });
  }

  // Add permission to role (by permission ID)
  static addPermissionToRole(roleId: number, permissionId: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run(`INSERT OR IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)`, 
        [roleId, permissionId], (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  }

  // Add permission to role by name
  static async addPermissionToRoleByName(roleId: number, permissionName: string): Promise<void> {
    const permission = await this.getPermissionByName(permissionName);
    if (!permission) {
      throw new Error(`Permission '${permissionName}' not found`);
    }
    return this.addPermissionToRole(roleId, permission.id);
  }

  // Remove permission from role (by permission ID)
  static removePermissionFromRole(roleId: number, permissionId: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run(`DELETE FROM role_permissions WHERE role_id = ? AND permission_id = ?`, 
        [roleId, permissionId], (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  }

  // Remove permission from role by name
  static async removePermissionFromRoleByName(roleId: number, permissionName: string): Promise<void> {
    const permission = await this.getPermissionByName(permissionName);
    if (!permission) {
      throw new Error(`Permission '${permissionName}' not found`);
    }
    return this.removePermissionFromRole(roleId, permission.id);
  }

  // Get all permissions for a role
  static getRolePermissions(roleId: number): Promise<Permission[]> {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT p.* 
        FROM permissions p
        INNER JOIN role_permissions rp ON p.id = rp.permission_id
        WHERE rp.role_id = ?
        ORDER BY p.name
      `;
      
      db.all(query, [roleId], (err, rows: any[]) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows as Permission[]);
        }
      });
    });
  }

  // Update permission
  static updatePermission(permissionId: number, permissionData: { name: string; description?: string; resource?: string; action: string }): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run(`UPDATE permissions SET name = ?, description = ?, resource = ?, action = ?, updated_at = DATETIME('now') WHERE id = ?`, 
        [permissionData.name, permissionData.description, permissionData.resource, permissionData.action, permissionId], 
        function(err) {
        if (err) {
          reject(err);
        } else if (this.changes === 0) {
          reject(new Error('Permission not found'));
        } else {
          resolve();
        }
      });
    });
  }

  // Delete permission
  static deletePermission(permissionId: number): Promise<void> {
    return new Promise(async (resolve, reject) => {
      try {
        // First remove this permission from all roles
        await new Promise<void>((resolve, reject) => {
          db.run(`DELETE FROM role_permissions WHERE permission_id = ?`, [permissionId], (err) => {
            if (err) {
              reject(err);
            } else {
              resolve();
            }
          });
        });

        // Then delete the permission
        await new Promise<void>((resolve, reject) => {
          db.run(`DELETE FROM permissions WHERE id = ?`, [permissionId], function(err) {
            if (err) {
              reject(err);
            } else if (this.changes === 0) {
              reject(new Error('Permission not found'));
            } else {
              resolve();
            }
          });
        });

        resolve();
      } catch (error) {
        reject(error);
      }
    });
  }

  // Utility method to check if user can manage patients
  static async canManagePatients(userId: number): Promise<boolean> {
    return this.hasPermission(userId, PERMISSIONS.MANAGE_PATIENTS);
  }

  // Utility method to check if user can view patients
  static async canViewPatients(userId: number): Promise<boolean> {
    return this.hasPermission(userId, PERMISSIONS.VIEW_PATIENTS);
  }

  // Utility method to check if user can create patients
  static async canCreatePatients(userId: number): Promise<boolean> {
    return this.hasPermission(userId, PERMISSIONS.CREATE_PATIENTS);
  }

  // Utility method to check if user can edit patients
  static async canEditPatients(userId: number): Promise<boolean> {
    return this.hasPermission(userId, PERMISSIONS.EDIT_PATIENTS);
  }

  // Utility method to check if user can delete patients
  static async canDeletePatients(userId: number): Promise<boolean> {
    return this.hasPermission(userId, PERMISSIONS.DELETE_PATIENTS);
  }

  // Utility method to check if user can manage users
  static async canManageUsers(userId: number): Promise<boolean> {
    return this.hasPermission(userId, PERMISSIONS.MANAGE_USERS);
  }

  // Utility method to check if user can manage roles
  static async canManageRoles(userId: number): Promise<boolean> {
    return this.hasPermission(userId, PERMISSIONS.MANAGE_ROLES);
  }

  // Utility method to check if user can manage history
  static async canManageHistory(userId: number): Promise<boolean> {
    return this.hasPermission(userId, PERMISSIONS.MANAGE_HISTORY);
  }

  // Utility method to check if user can view history
  static async canViewHistory(userId: number): Promise<boolean> {
    return this.hasPermission(userId, PERMISSIONS.VIEW_HISTORY);
  }

  // Utility method to check if user can manage guardians
  static async canManageGuardians(userId: number): Promise<boolean> {
    return this.hasPermission(userId, PERMISSIONS.MANAGE_GUARDIANS);
  }
}