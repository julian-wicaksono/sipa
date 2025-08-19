import { useState, useEffect } from 'react';
import { RoleWithPermissions } from '../../../types/roleTypes';
import { Permission } from '../../../types/permissionTypes';

interface RolesListState {
  roles: RoleWithPermissions[];
  permissions: Permission[];
  loading: boolean;
  error: string;
  message: string;
  editingRoleId: number | null;
  editingRoleName: string;
  editingRoleDescription: string;
  selectedPermissions: number[];
  showAddForm: boolean;
}

export const useRolesList = () => {
  const [state, setState] = useState<RolesListState>({
    roles: [],
    permissions: [],
    loading: true,
    error: '',
    message: '',
    editingRoleId: null,
    editingRoleName: '',
    editingRoleDescription: '',
    selectedPermissions: [],
    showAddForm: false
  });

  const updateState = (updates: Partial<RolesListState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const loadRoles = async () => {
    try {
      updateState({ loading: true, error: '' });
      
      const rolesResult = await window.electronAPI.getRolesWithPermissions();
      if (!rolesResult.success) {
        throw new Error(rolesResult.message || 'Failed to load roles');
      }

      updateState({
        roles: rolesResult.roles || [],
        loading: false
      });
    } catch (error: any) {
      updateState({
        loading: false,
        error: error.message || 'An error occurred while loading roles'
      });
    }
  };

  const loadPermissions = async () => {
    try {
      const permissionsResult = await window.electronAPI.getAllPermissions();
      if (!permissionsResult.success) {
        throw new Error(permissionsResult.message || 'Failed to load permissions');
      }

      updateState({
        permissions: permissionsResult.permissions || []
      });
    } catch (error: any) {
      updateState({
        error: error.message || 'An error occurred while loading permissions'
      });
    }
  };

  const handleEditRole = (roleId: number, name: string, description: string, permissionIds: number[]) => {
    updateState({
      editingRoleId: roleId,
      editingRoleName: name,
      editingRoleDescription: description,
      selectedPermissions: permissionIds,
      showAddForm: false
    });
  };

  const handleCancelEdit = () => {
    updateState({
      editingRoleId: null,
      editingRoleName: '',
      editingRoleDescription: '',
      selectedPermissions: [],
      showAddForm: false
    });
  };

  const handleShowAddForm = () => {
    updateState({
      showAddForm: true,
      editingRoleName: '',
      editingRoleDescription: '',
      selectedPermissions: [],
      editingRoleId: null
    });
  };

  const handleCreateRole = async () => {
    try {
      const { editingRoleName, editingRoleDescription, selectedPermissions } = state;
      
      if (!editingRoleName.trim()) {
        updateState({ message: 'Role name is required' });
        return;
      }

      const result = await window.electronAPI.createRole({
        name: editingRoleName.trim(),
        description: editingRoleDescription.trim(),
        permissionIds: selectedPermissions
      });

      if (!result.success) {
        throw new Error(result.message || 'Failed to create role');
      }

      updateState({
        message: 'Role created successfully',
        showAddForm: false,
        editingRoleName: '',
        editingRoleDescription: '',
        selectedPermissions: []
      });

      await loadRoles();

      setTimeout(() => {
        updateState({ message: '' });
      }, 3000);

    } catch (error: any) {
      updateState({
        message: error.message || 'Failed to create role'
      });
    }
  };

  const handleRoleNameChange = (name: string) => {
    updateState({ editingRoleName: name });
  };

  const handleRoleDescriptionChange = (description: string) => {
    updateState({ editingRoleDescription: description });
  };

  const handlePermissionToggle = (permissionId: number) => {
    const { selectedPermissions } = state;
    const newSelectedPermissions = selectedPermissions.includes(permissionId)
      ? selectedPermissions.filter(id => id !== permissionId)
      : [...selectedPermissions, permissionId];
    
    updateState({ selectedPermissions: newSelectedPermissions });
  };

  const handleSaveRole = async (roleId: number) => {
    try {
      const { editingRoleName, editingRoleDescription, selectedPermissions } = state;
      
      if (!editingRoleName.trim()) {
        updateState({ message: 'Role name is required' });
        return;
      }

      const result = await window.electronAPI.updateRole(roleId, {
        name: editingRoleName.trim(),
        description: editingRoleDescription.trim(),
        permissionIds: selectedPermissions
      });

      if (!result.success) {
        throw new Error(result.message || 'Failed to update role');
      }

      updateState({
        message: 'Role updated successfully',
        editingRoleId: null,
        editingRoleName: '',
        editingRoleDescription: '',
        selectedPermissions: [],
        showAddForm: false
      });

      await loadRoles();

      setTimeout(() => {
        updateState({ message: '' });
      }, 3000);

    } catch (error: any) {
      updateState({
        message: error.message || 'Failed to update role'
      });
    }
  };

  const handleDeleteRole = async (roleId: number, roleName: string) => {
    if (!confirm(`Are you sure you want to delete role "${roleName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const result = await window.electronAPI.deleteRole(roleId);
      if (!result.success) {
        throw new Error(result.message || 'Failed to delete role');
      }

      updateState({ message: `Role "${roleName}" deleted successfully` });
      
      await loadRoles();

      setTimeout(() => {
        updateState({ message: '' });
      }, 3000);

    } catch (error: any) {
      updateState({
        message: error.message || 'Failed to delete role'
      });
    }
  };

  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toLocaleString();
    } catch {
      return 'Invalid date';
    }
  };

  useEffect(() => {
    loadRoles();
    loadPermissions();
  }, []);

  return {
    roles: state.roles,
    permissions: state.permissions,
    loading: state.loading,
    error: state.error,
    message: state.message,
    editingRoleId: state.editingRoleId,
    editingRoleName: state.editingRoleName,
    editingRoleDescription: state.editingRoleDescription,
    selectedPermissions: state.selectedPermissions,
    showAddForm: state.showAddForm,
    loadRoles,
    loadPermissions,
    handleEditRole,
    handleCancelEdit,
    handleShowAddForm,
    handleCreateRole,
    handleRoleNameChange,
    handleRoleDescriptionChange,
    handlePermissionToggle,
    handleSaveRole,
    handleDeleteRole,
    formatDate
  };
};