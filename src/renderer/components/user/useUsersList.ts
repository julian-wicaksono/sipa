import { useState, useEffect } from 'react';
import { UserWithRole, UserRole } from '../../../types/roleTypes';

interface UsersListState {
  users: UserWithRole[];
  roles: UserRole[];
  loading: boolean;
  error: string;
  message: string;
  editingUserId: number | null;
  selectedRole: string;
}

export const useUsersList = () => {
  const [state, setState] = useState<UsersListState>({
    users: [],
    roles: [],
    loading: true,
    error: '',
    message: '',
    editingUserId: null,
    selectedRole: ''
  });

  const updateState = (updates: Partial<UsersListState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const loadUsers = async () => {
    try {
      updateState({ loading: true, error: '' });
      
      // Load users with role information
      const usersResult = await window.electronAPI.getUsersWithRoles();
      if (!usersResult.success) {
        throw new Error(usersResult.message || 'Failed to load users');
      }

      // Load available roles
      const rolesResult = await window.electronAPI.getAllRoles();
      if (!rolesResult.success) {
        throw new Error(rolesResult.message || 'Failed to load roles');
      }

      updateState({
        users: usersResult.users || [],
        roles: rolesResult.roles || [],
        loading: false
      });
    } catch (error: any) {
      updateState({
        loading: false,
        error: error.message || 'An error occurred while loading users'
      });
    }
  };

  const handleEditUser = (userId: number, currentRoleId?: number) => {
    updateState({
      editingUserId: userId,
      selectedRole: currentRoleId ? currentRoleId.toString() : ''
    });
  };

  const handleCancelEdit = () => {
    updateState({
      editingUserId: null,
      selectedRole: ''
    });
  };

  const handleRoleChange = (roleId: string) => {
    updateState({ selectedRole: roleId });
  };

  const handleSaveRole = async (userId: number) => {
    try {
      const roleId = parseInt(state.selectedRole);
      if (isNaN(roleId)) {
        updateState({ message: 'Please select a valid role' });
        return;
      }

      const result = await window.electronAPI.assignUserRole(userId, roleId);
      if (!result.success) {
        throw new Error(result.message || 'Failed to assign role');
      }

      updateState({
        message: 'Role assigned successfully',
        editingUserId: null,
        selectedRole: ''
      });

      // Reload users to show updated information
      await loadUsers();

      // Clear message after 3 seconds
      setTimeout(() => {
        updateState({ message: '' });
      }, 3000);

    } catch (error: any) {
      updateState({
        message: error.message || 'Failed to assign role'
      });
    }
  };

  const handleDeleteUser = async (userId: number, username: string) => {
    if (!confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const result = await window.electronAPI.deleteUser(userId);
      if (!result.success) {
        throw new Error(result.message || 'Failed to delete user');
      }

      updateState({ message: `User "${username}" deleted successfully` });
      
      // Reload users list
      await loadUsers();

      // Clear message after 3 seconds
      setTimeout(() => {
        updateState({ message: '' });
      }, 3000);

    } catch (error: any) {
      updateState({
        message: error.message || 'Failed to delete user'
      });
    }
  };

  const formatLastLogin = (lastLogin: string): string => {
    try {
      const date = new Date(lastLogin);
      return date.toLocaleString();
    } catch {
      return 'Invalid date';
    }
  };

  // Load users on component mount
  useEffect(() => {
    loadUsers();
  }, []);

  return {
    users: state.users,
    roles: state.roles,
    loading: state.loading,
    error: state.error,
    message: state.message,
    editingUserId: state.editingUserId,
    selectedRole: state.selectedRole,
    loadUsers,
    handleEditUser,
    handleCancelEdit,
    handleRoleChange,
    handleSaveRole,
    handleDeleteUser,
    formatLastLogin
  };
};