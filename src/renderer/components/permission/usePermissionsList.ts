import { useState, useEffect } from 'react';
import { Permission } from '../../../types/permissionTypes';

interface PermissionsListState {
  permissions: Permission[];
  loading: boolean;
  error: string;
  message: string;
  editingPermissionId: number | null;
  editingPermissionName: string;
  editingPermissionDescription: string;
  editingPermissionResource: string;
  editingPermissionAction: string;
  showAddForm: boolean;
}

export const usePermissionsList = () => {
  const [state, setState] = useState<PermissionsListState>({
    permissions: [],
    loading: true,
    error: '',
    message: '',
    editingPermissionId: null,
    editingPermissionName: '',
    editingPermissionDescription: '',
    editingPermissionResource: '',
    editingPermissionAction: '',
    showAddForm: false
  });

  const updateState = (updates: Partial<PermissionsListState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const loadPermissions = async () => {
    try {
      updateState({ loading: true, error: '' });
      
      const result = await window.electronAPI.getAllPermissions();
      if (!result.success) {
        throw new Error(result.message || 'Failed to load permissions');
      }

      updateState({
        permissions: result.permissions || [],
        loading: false
      });
    } catch (error: any) {
      updateState({
        loading: false,
        error: error.message || 'An error occurred while loading permissions'
      });
    }
  };

  const handleEditPermission = (
    permissionId: number,
    name: string,
    description: string,
    resource: string,
    action: string
  ) => {
    updateState({
      editingPermissionId: permissionId,
      editingPermissionName: name,
      editingPermissionDescription: description,
      editingPermissionResource: resource,
      editingPermissionAction: action,
      showAddForm: false
    });
  };

  const handleCancelEdit = () => {
    updateState({
      editingPermissionId: null,
      editingPermissionName: '',
      editingPermissionDescription: '',
      editingPermissionResource: '',
      editingPermissionAction: '',
      showAddForm: false
    });
  };

  const handleShowAddForm = () => {
    updateState({
      showAddForm: true,
      editingPermissionName: '',
      editingPermissionDescription: '',
      editingPermissionResource: '',
      editingPermissionAction: '',
      editingPermissionId: null
    });
  };

  const handleCreatePermission = async () => {
    try {
      const { editingPermissionName, editingPermissionDescription, editingPermissionResource, editingPermissionAction } = state;
      
      if (!editingPermissionName.trim()) {
        updateState({ message: 'Permission name is required' });
        return;
      }

      if (!editingPermissionAction.trim()) {
        updateState({ message: 'Permission action is required' });
        return;
      }

      const result = await window.electronAPI.createPermission({
        name: editingPermissionName.trim(),
        description: editingPermissionDescription.trim() || undefined,
        resource: editingPermissionResource.trim() || undefined,
        action: editingPermissionAction.trim()
      });

      if (!result.success) {
        throw new Error(result.message || 'Failed to create permission');
      }

      updateState({
        message: 'Permission created successfully',
        showAddForm: false,
        editingPermissionName: '',
        editingPermissionDescription: '',
        editingPermissionResource: '',
        editingPermissionAction: ''
      });

      await loadPermissions();

      setTimeout(() => {
        updateState({ message: '' });
      }, 3000);

    } catch (error: any) {
      updateState({
        message: error.message || 'Failed to create permission'
      });
    }
  };

  const handlePermissionNameChange = (name: string) => {
    updateState({ editingPermissionName: name });
  };

  const handlePermissionDescriptionChange = (description: string) => {
    updateState({ editingPermissionDescription: description });
  };

  const handlePermissionResourceChange = (resource: string) => {
    updateState({ editingPermissionResource: resource });
  };

  const handlePermissionActionChange = (action: string) => {
    updateState({ editingPermissionAction: action });
  };

  const handleSavePermission = async (permissionId: number) => {
    try {
      const { editingPermissionName, editingPermissionDescription, editingPermissionResource, editingPermissionAction } = state;
      
      if (!editingPermissionName.trim()) {
        updateState({ message: 'Permission name is required' });
        return;
      }

      if (!editingPermissionAction.trim()) {
        updateState({ message: 'Permission action is required' });
        return;
      }

      const result = await window.electronAPI.updatePermission(permissionId, {
        name: editingPermissionName.trim(),
        description: editingPermissionDescription.trim() || undefined,
        resource: editingPermissionResource.trim() || undefined,
        action: editingPermissionAction.trim()
      });

      if (!result.success) {
        throw new Error(result.message || 'Failed to update permission');
      }

      updateState({
        message: 'Permission updated successfully',
        editingPermissionId: null,
        editingPermissionName: '',
        editingPermissionDescription: '',
        editingPermissionResource: '',
        editingPermissionAction: '',
        showAddForm: false
      });

      await loadPermissions();

      setTimeout(() => {
        updateState({ message: '' });
      }, 3000);

    } catch (error: any) {
      updateState({
        message: error.message || 'Failed to update permission'
      });
    }
  };

  const handleDeletePermission = async (permissionId: number, permissionName: string) => {
    if (!confirm(`Are you sure you want to delete permission "${permissionName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const result = await window.electronAPI.deletePermission(permissionId);
      if (!result.success) {
        throw new Error(result.message || 'Failed to delete permission');
      }

      updateState({ message: `Permission "${permissionName}" deleted successfully` });
      
      await loadPermissions();

      setTimeout(() => {
        updateState({ message: '' });
      }, 3000);

    } catch (error: any) {
      updateState({
        message: error.message || 'Failed to delete permission'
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
    loadPermissions();
  }, []);

  return {
    permissions: state.permissions,
    loading: state.loading,
    error: state.error,
    message: state.message,
    editingPermissionId: state.editingPermissionId,
    editingPermissionName: state.editingPermissionName,
    editingPermissionDescription: state.editingPermissionDescription,
    editingPermissionResource: state.editingPermissionResource,
    editingPermissionAction: state.editingPermissionAction,
    showAddForm: state.showAddForm,
    loadPermissions,
    handleEditPermission,
    handleCancelEdit,
    handleShowAddForm,
    handleCreatePermission,
    handlePermissionNameChange,
    handlePermissionDescriptionChange,
    handlePermissionResourceChange,
    handlePermissionActionChange,
    handleSavePermission,
    handleDeletePermission,
    formatDate
  };
};