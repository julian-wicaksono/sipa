export interface Permission {
  id: number;
  name: string;
  description?: string;
  resource?: string;
  action: string;
  created_at: string;
  updated_at: string;
}

export interface RolePermission {
  role_id: number;
  permission_id: number;
  created_at: string;
}

// Common permissions
export const PERMISSIONS = {
  MANAGE_USERS: 'manage_users',
  VIEW_USERS: 'view_users',
  CREATE_USERS: 'create_users',
  EDIT_USERS: 'edit_users',
  DELETE_USERS: 'delete_users',
  
  MANAGE_PATIENTS: 'manage_patients',
  VIEW_PATIENTS: 'view_patients',
  CREATE_PATIENTS: 'create_patients',
  EDIT_PATIENTS: 'edit_patients',
  DELETE_PATIENTS: 'delete_patients',
  
  MANAGE_ROLES: 'manage_roles',
  VIEW_ROLES: 'view_roles',
  
  MANAGE_GUARDIANS: 'manage_guardians',
  VIEW_GUARDIANS: 'view_guardians',
  
  MANAGE_HISTORY: 'manage_history',
  VIEW_HISTORY: 'view_history',
  CREATE_HISTORY: 'create_history',
  EDIT_HISTORY: 'edit_history',
  DELETE_HISTORY: 'delete_history'
} as const;

// Common actions
export const ACTIONS = {
  CREATE: 'create',
  READ: 'read',
  UPDATE: 'update',
  DELETE: 'delete'
} as const;

// Common resources
export const RESOURCES = {
  USERS: 'users',
  PATIENTS: 'patients',
  ROLES: 'roles',
  GUARDIANS: 'guardians',
  HISTORY: 'history'
} as const;

export type PermissionName = typeof PERMISSIONS[keyof typeof PERMISSIONS];
export type ActionType = typeof ACTIONS[keyof typeof ACTIONS];
export type ResourceType = typeof RESOURCES[keyof typeof RESOURCES];