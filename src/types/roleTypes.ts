import { Permission, RolePermission } from './permissionTypes';

// Re-export permission interfaces for backward compatibility
export type { Permission, RolePermission } from './permissionTypes';

export interface UserRole {
  id: number;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface RoleWithPermissions extends UserRole {
  permissions: Permission[];
}

export interface UserWithRole {
  id: number;
  username: string;
  last_login?: string;
  role_id?: number;
  role?: UserRole;
}

// Common role names
export const ROLE_NAMES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  NURSE: 'nurse',
  RECEPTIONIST: 'receptionist'
} as const;

// Re-export permission constants from permissionTypes
export { PERMISSIONS, ACTIONS, RESOURCES } from './permissionTypes';

export type RoleName = typeof ROLE_NAMES[keyof typeof ROLE_NAMES];

// Re-export permission types from permissionTypes
export type { PermissionName, ActionType, ResourceType } from './permissionTypes';