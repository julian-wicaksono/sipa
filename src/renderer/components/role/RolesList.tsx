import React from 'react';
import { useRolesList } from './useRolesList';
import { useTranslation } from '../../translations';

const RolesList: React.FC = () => {
  const { t } = useTranslation();
  const {
    roles,
    permissions,
    loading,
    error,
    message,
    editingRoleId,
    editingRoleName,
    editingRoleDescription,
    selectedPermissions,
    showAddForm,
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
  } = useRolesList();

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">{t('roles.loading')}</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('roles.management')}</h1>
            <p className="text-gray-600">{t('roles.management')}</p>
          </div>
          <button
            onClick={handleShowAddForm}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
          >
            {t('roles.addRole')}
          </button>
        </div>
      </div>

      {message && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {showAddForm && (
        <div className="mb-6 bg-white shadow overflow-hidden sm:rounded-md p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">{t('roles.createRole')}</h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t('roles.name')}
                </label>
                <input
                  type="text"
                  value={editingRoleName}
                  onChange={(e) => handleRoleNameChange(e.target.value)}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t('roles.description')}
                </label>
                <input
                  type="text"
                  value={editingRoleDescription}
                  onChange={(e) => handleRoleDescriptionChange(e.target.value)}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('roles.permissions')}
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {permissions.map((permission) => (
                  <label key={permission.id} className="flex items-start">
                    <input
                      type="checkbox"
                      checked={selectedPermissions.includes(permission.id)}
                      onChange={() => handlePermissionToggle(permission.id)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-0.5"
                    />
                    <div className="ml-2 text-sm">
                      <div className="text-gray-900">{permission.name}</div>
                      {permission.description && (
                        <div className="text-gray-500 text-xs">{permission.description}</div>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={handleCreateRole}
                className="px-4 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600"
              >
                {t('roles.createRole')}
              </button>
              <button
                onClick={handleCancelEdit}
                className="px-4 py-2 bg-gray-500 text-white text-sm rounded hover:bg-gray-600"
              >
                {t('actions.cancel')}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {roles.map((role) => (
            <li key={role.id} className="px-6 py-4">
              {editingRoleId === role.id ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        {t('roles.name')}
                      </label>
                      <input
                        type="text"
                        value={editingRoleName}
                        onChange={(e) => handleRoleNameChange(e.target.value)}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        {t('roles.description')}
                      </label>
                      <input
                        type="text"
                        value={editingRoleDescription}
                        onChange={(e) => handleRoleDescriptionChange(e.target.value)}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('roles.permissions')}
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {permissions.map((permission) => (
                        <label key={permission.id} className="flex items-start">
                          <input
                            type="checkbox"
                            checked={selectedPermissions.includes(permission.id)}
                            onChange={() => handlePermissionToggle(permission.id)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-0.5"
                          />
                          <div className="ml-2 text-sm">
                            <div className="text-gray-900">{permission.name}</div>
                            {permission.description && (
                              <div className="text-gray-500 text-xs">{permission.description}</div>
                            )}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleSaveRole(role.id)}
                      className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                    >
                      {t('actions.save')}
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600"
                    >
                      {t('actions.cancel')}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">
                          {role.name}
                        </h3>
                        {role.description && (
                          <p className="text-sm text-gray-500">{role.description}</p>
                        )}
                        <div className="mt-1 text-xs text-gray-400">
                          Created: {formatDate(role.created_at)} | 
                          Updated: {formatDate(role.updated_at)}
                        </div>
                        {role.permissions && role.permissions.length > 0 && (
                          <div className="mt-2">
                            <div className="text-xs text-gray-500 mb-1">{t('roles.permissions')}:</div>
                            <div className="flex flex-wrap gap-1">
                              {role.permissions.map((permission) => (
                                <span
                                  key={permission.id}
                                  className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800"
                                >
                                  {permission.name}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditRole(role.id, role.name, role.description || '', role.permissions?.map(p => p.id) || [])}
                      className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                    >
                      {t('actions.edit')}
                    </button>
                    <button
                      onClick={() => handleDeleteRole(role.id, role.name)}
                      className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                    >
                      {t('actions.delete')}
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RolesList;