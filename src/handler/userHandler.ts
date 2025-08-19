import { ipcMain } from 'electron';
import { UserService } from '../services/userService';
import { RoleService } from '../services/roleService';
import { PermissionService } from '../services/permissionService';
import { LoginCredentials } from '../types/userTypes';

export function setupUserHandler() {
  ipcMain.handle('login', async (event, credentials: LoginCredentials) => {
    try {
      return await UserService.login(credentials);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('register', async (event, credentials: LoginCredentials) => {
    try {
      return await UserService.register(credentials);
    } catch (error: any) {
      throw error;
    }
  });

  // User management handlers
  ipcMain.handle('get-users-with-roles', async () => {
    try {
      const users = await UserService.getAllUsersWithRoles();
      return { success: true, users };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  ipcMain.handle('get-users-by-role', async (event, roleName: string) => {
    try {
      const users = await UserService.getUsersByRole(roleName);
      return { success: true, users };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  ipcMain.handle('get-all-roles', async () => {
    try {
      const roles = await RoleService.getAllRoles();
      return { success: true, roles };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  ipcMain.handle('assign-user-role', async (event, { userId, roleId }) => {
    try {
      await RoleService.assignRoleToUser(userId, roleId);
      return { success: true, message: 'Role assigned successfully' };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  ipcMain.handle('delete-user', async (event, { userId }) => {
    try {
      await UserService.deleteUser(userId);
      return { success: true, message: 'User deleted successfully' };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  // Role management handlers
  ipcMain.handle('get-roles-with-permissions', async () => {
    try {
      const roles = await RoleService.getAllRolesWithPermissions();
      return { success: true, roles };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  ipcMain.handle('create-role', async (event, roleData: { name: string; description?: string; permissionIds: number[] }) => {
    try {
      await RoleService.createRole(roleData);
      return { success: true, message: 'Role created successfully' };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  ipcMain.handle('update-role', async (event, roleId: number, roleData: { name: string; description?: string; permissionIds: number[] }) => {
    try {
      await RoleService.updateRole(roleId, roleData);
      return { success: true, message: 'Role updated successfully' };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  ipcMain.handle('delete-role', async (event, roleId: number) => {
    try {
      await RoleService.deleteRole(roleId);
      return { success: true, message: 'Role deleted successfully' };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  // Permission management handlers
  ipcMain.handle('get-all-permissions', async () => {
    try {
      const permissions = await PermissionService.getAllPermissions();
      return { success: true, permissions };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  ipcMain.handle('create-permission', async (event, permissionData: { name: string; description?: string; resource?: string; action: string }) => {
    try {
      await PermissionService.createPermission(permissionData.name, permissionData.description, permissionData.resource, permissionData.action);
      return { success: true, message: 'Permission created successfully' };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  ipcMain.handle('update-permission', async (event, permissionId: number, permissionData: { name: string; description?: string; resource?: string; action: string }) => {
    try {
      await PermissionService.updatePermission(permissionId, permissionData);
      return { success: true, message: 'Permission updated successfully' };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });

  ipcMain.handle('delete-permission', async (event, permissionId: number) => {
    try {
      await PermissionService.deletePermission(permissionId);
      return { success: true, message: 'Permission deleted successfully' };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  });
}