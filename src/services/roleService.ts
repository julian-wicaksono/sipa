import db from '../helpers/databaseHelper';
import { 
  UserRole, 
  RolePermission, 
  Permission, 
  RoleWithPermissions,
  UserWithRole,
  ROLE_NAMES,
  PERMISSIONS,
  ACTIONS,
  RESOURCES 
} from '../types/roleTypes';
import { PermissionService } from './permissionService';

export class RoleService {
  
  // Get all roles
  static getAllRoles(): Promise<UserRole[]> {
    return new Promise((resolve, reject) => {
      db.all(`SELECT * FROM user_roles ORDER BY name`, (err, rows: any[]) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows as UserRole[]);
        }
      });
    });
  }

  // Get all permissions - delegated to PermissionService
  static getAllPermissions(): Promise<Permission[]> {
    return PermissionService.getAllPermissions();
  }

  // Get permission by ID - delegated to PermissionService
  static getPermissionById(permissionId: number): Promise<Permission | null> {
    return PermissionService.getPermissionById(permissionId);
  }

  // Get permission by name - delegated to PermissionService
  static getPermissionByName(name: string): Promise<Permission | null> {
    return PermissionService.getPermissionByName(name);
  }

  // Get role by ID
  static getRoleById(roleId: number): Promise<UserRole | null> {
    return new Promise((resolve, reject) => {
      db.get(`SELECT * FROM user_roles WHERE id = ?`, [roleId], (err, row: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(row as UserRole || null);
        }
      });
    });
  }

  // Get role by name
  static getRoleByName(name: string): Promise<UserRole | null> {
    return new Promise((resolve, reject) => {
      db.get(`SELECT * FROM user_roles WHERE name = ?`, [name], (err, row: any) => {
        if (err) {
          reject(err);
        } else {
          resolve(row as UserRole || null);
        }
      });
    });
  }

  // Get role with permissions
  static getRoleWithPermissions(roleId: number): Promise<RoleWithPermissions | null> {
    return new Promise((resolve, reject) => {
      // First get the role
      this.getRoleById(roleId).then(role => {
        if (!role) {
          resolve(null);
          return;
        }

        // Get permissions for this role via PermissionService
        PermissionService.getRolePermissions(roleId).then(permissions => {
          const roleWithPermissions: RoleWithPermissions = {
            ...role,
            permissions: permissions
          };
          resolve(roleWithPermissions);
        }).catch(reject);
      }).catch(reject);
    });
  }

  // Get user with role information
  static getUserWithRole(userId: number): Promise<UserWithRole | null> {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT 
          u.id, u.username, u.last_login, u.role_id,
          r.id as role_id, r.name as role_name, r.description as role_description,
          r.created_at as role_created_at, r.updated_at as role_updated_at
        FROM users u
        LEFT JOIN user_roles r ON u.role_id = r.id
        WHERE u.id = ?
      `;
      
      db.get(query, [userId], (err, row: any) => {
        if (err) {
          reject(err);
        } else if (!row) {
          resolve(null);
        } else {
          const user: UserWithRole = {
            id: row.id,
            username: row.username,
            last_login: row.last_login,
            role_id: row.role_id,
            role: row.role_id ? {
              id: row.role_id,
              name: row.role_name,
              description: row.role_description,
              created_at: row.role_created_at,
              updated_at: row.role_updated_at
            } : undefined
          };
          resolve(user);
        }
      });
    });
  }

  // Check if user has permission - delegated to PermissionService
  static async hasPermission(
    userId: number, 
    permissionName: string
  ): Promise<boolean> {
    return PermissionService.hasPermission(userId, permissionName);
  }

  // Check if user has permission by resource and action - delegated to PermissionService
  static async hasPermissionByResourceAction(
    userId: number, 
    resource: string, 
    action: string
  ): Promise<boolean> {
    return PermissionService.hasPermissionByResourceAction(userId, resource, action);
  }

  // Assign role to user
  static assignRoleToUser(userId: number, roleId: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run(`UPDATE users SET role_id = ? WHERE id = ?`, [roleId, userId], (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  }

  // Create new role with permissions
  static createRole(roleData: { name: string; description?: string; permissionIds: number[] }): Promise<number> {
    return new Promise(async (resolve, reject) => {
      try {
        // Create the role first
        const roleId = await new Promise<number>((resolve, reject) => {
          db.run(`INSERT INTO user_roles (name, description) VALUES (?, ?)`, 
            [roleData.name, roleData.description], function(err) {
            if (err) {
              reject(err);
            } else {
              resolve(this.lastID);
            }
          });
        });

        // Add permissions to the role
        for (const permissionId of roleData.permissionIds) {
          await PermissionService.addPermissionToRole(roleId, permissionId);
        }

        resolve(roleId);
      } catch (error) {
        reject(error);
      }
    });
  }

  // Create new permission - delegated to PermissionService
  static createPermission(
    name: string, 
    description?: string, 
    resource?: string, 
    action?: string
  ): Promise<number> {
    return PermissionService.createPermission(name, description, resource, action);
  }

  // Add permission to role (by permission ID) - delegated to PermissionService
  static addPermissionToRole(roleId: number, permissionId: number): Promise<void> {
    return PermissionService.addPermissionToRole(roleId, permissionId);
  }

  // Add permission to role by name - delegated to PermissionService
  static async addPermissionToRoleByName(roleId: number, permissionName: string): Promise<void> {
    return PermissionService.addPermissionToRoleByName(roleId, permissionName);
  }

  // Remove permission from role (by permission ID) - delegated to PermissionService
  static removePermissionFromRole(roleId: number, permissionId: number): Promise<void> {
    return PermissionService.removePermissionFromRole(roleId, permissionId);
  }

  // Remove permission from role by name - delegated to PermissionService
  static async removePermissionFromRoleByName(roleId: number, permissionName: string): Promise<void> {
    return PermissionService.removePermissionFromRoleByName(roleId, permissionName);
  }

  // Get all permissions for a role - delegated to PermissionService
  static getRolePermissions(roleId: number): Promise<Permission[]> {
    return PermissionService.getRolePermissions(roleId);
  }

  // Utility method to check if user is admin
  static async isAdmin(userId: number): Promise<boolean> {
    try {
      const user = await this.getUserWithRole(userId);
      return user?.role?.name === ROLE_NAMES.ADMIN;
    } catch (error) {
      return false;
    }
  }

  // Utility method to check if user can manage patients - delegated to PermissionService
  static async canManagePatients(userId: number): Promise<boolean> {
    return PermissionService.canManagePatients(userId);
  }

  // Utility method to check if user can view patients - delegated to PermissionService
  static async canViewPatients(userId: number): Promise<boolean> {
    return PermissionService.canViewPatients(userId);
  }

  // Utility method to check if user can create patients - delegated to PermissionService
  static async canCreatePatients(userId: number): Promise<boolean> {
    return PermissionService.canCreatePatients(userId);
  }

  // Utility method to check if user can edit patients - delegated to PermissionService
  static async canEditPatients(userId: number): Promise<boolean> {
    return PermissionService.canEditPatients(userId);
  }

  // Utility method to check if user can delete patients - delegated to PermissionService
  static async canDeletePatients(userId: number): Promise<boolean> {
    return PermissionService.canDeletePatients(userId);
  }

  // Utility method to check if user can manage users - delegated to PermissionService
  static async canManageUsers(userId: number): Promise<boolean> {
    return PermissionService.canManageUsers(userId);
  }

  // Utility method to check if user can manage roles - delegated to PermissionService
  static async canManageRoles(userId: number): Promise<boolean> {
    return PermissionService.canManageRoles(userId);
  }

  // Utility method to check if user can manage history - delegated to PermissionService
  static async canManageHistory(userId: number): Promise<boolean> {
    return PermissionService.canManageHistory(userId);
  }

  // Utility method to check if user can view history - delegated to PermissionService
  static async canViewHistory(userId: number): Promise<boolean> {
    return PermissionService.canViewHistory(userId);
  }

  // Utility method to check if user can manage guardians - delegated to PermissionService
  static async canManageGuardians(userId: number): Promise<boolean> {
    return PermissionService.canManageGuardians(userId);
  }

  // Get all roles with their permissions
  static getAllRolesWithPermissions(): Promise<RoleWithPermissions[]> {
    return new Promise(async (resolve, reject) => {
      try {
        const roles = await this.getAllRoles();
        const rolesWithPermissions: RoleWithPermissions[] = [];
        
        for (const role of roles) {
          const roleWithPermissions = await this.getRoleWithPermissions(role.id);
          if (roleWithPermissions) {
            rolesWithPermissions.push(roleWithPermissions);
          }
        }
        
        resolve(rolesWithPermissions);
      } catch (error) {
        reject(error);
      }
    });
  }

  // Update role
  static updateRole(roleId: number, roleData: { name: string; description?: string; permissionIds: number[] }): Promise<void> {
    return new Promise(async (resolve, reject) => {
      try {
        // Update role basic information
        await new Promise<void>((resolve, reject) => {
          db.run(`UPDATE user_roles SET name = ?, description = ?, updated_at = DATETIME('now') WHERE id = ?`, 
            [roleData.name, roleData.description, roleId], (err) => {
            if (err) {
              reject(err);
            } else {
              resolve();
            }
          });
        });

        // Remove all existing permissions for this role
        await new Promise<void>((resolve, reject) => {
          db.run(`DELETE FROM role_permissions WHERE role_id = ?`, [roleId], (err) => {
            if (err) {
              reject(err);
            } else {
              resolve();
            }
          });
        });

        // Add new permissions
        for (const permissionId of roleData.permissionIds) {
          await PermissionService.addPermissionToRole(roleId, permissionId);
        }

        resolve();
      } catch (error) {
        reject(error);
      }
    });
  }

  // Delete role
  static deleteRole(roleId: number): Promise<void> {
    return new Promise(async (resolve, reject) => {
      try {
        // First remove all permissions associated with this role
        await new Promise<void>((resolve, reject) => {
          db.run(`DELETE FROM role_permissions WHERE role_id = ?`, [roleId], (err) => {
            if (err) {
              reject(err);
            } else {
              resolve();
            }
          });
        });

        // Remove role from any users that have it
        await new Promise<void>((resolve, reject) => {
          db.run(`UPDATE users SET role_id = NULL WHERE role_id = ?`, [roleId], (err) => {
            if (err) {
              reject(err);
            } else {
              resolve();
            }
          });
        });

        // Finally delete the role
        await new Promise<void>((resolve, reject) => {
          db.run(`DELETE FROM user_roles WHERE id = ?`, [roleId], function(err) {
            if (err) {
              reject(err);
            } else if (this.changes === 0) {
              reject(new Error('Role not found'));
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

  // Update permission - delegated to PermissionService
  static updatePermission(permissionId: number, permissionData: { name: string; description?: string; resource?: string; action: string }): Promise<void> {
    return PermissionService.updatePermission(permissionId, permissionData);
  }

  // Delete permission - delegated to PermissionService
  static deletePermission(permissionId: number): Promise<void> {
    return PermissionService.deletePermission(permissionId);
  }
}