import React from 'react';
import { usePermissionsList } from './usePermissionsList';
import { useTranslation } from '../../translations';

const PermissionsList: React.FC = () => {
  const { t } = useTranslation();
  const {
    permissions,
    loading,
    error,
    message,
    editingPermissionId,
    editingPermissionName,
    editingPermissionDescription,
    editingPermissionResource,
    editingPermissionAction,
    showAddForm,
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
  } = usePermissionsList();

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">{t('permissions.loading')}</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('permissions.management')}</h1>
            <p className="text-gray-600">{t('permissions.management')}</p>
          </div>
          <button
            onClick={handleShowAddForm}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
          >
            {t('permissions.addPermission')}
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
          <h2 className="text-lg font-medium text-gray-900 mb-4">{t('permissions.createPermission')}</h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t('permissions.name')}
                </label>
                <input
                  type="text"
                  value={editingPermissionName}
                  onChange={(e) => handlePermissionNameChange(e.target.value)}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="e.g., manage_users"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t('permissions.action')}
                </label>
                <input
                  type="text"
                  value={editingPermissionAction}
                  onChange={(e) => handlePermissionActionChange(e.target.value)}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="e.g., create, read, update, delete, manage"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t('permissions.resource')} ({t('form.optional')})
                </label>
                <input
                  type="text"
                  value={editingPermissionResource}
                  onChange={(e) => handlePermissionResourceChange(e.target.value)}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="e.g., users, patients, roles"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t('permissions.description')} ({t('form.optional')})
                </label>
                <input
                  type="text"
                  value={editingPermissionDescription}
                  onChange={(e) => handlePermissionDescriptionChange(e.target.value)}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Brief description of this permission"
                />
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={handleCreatePermission}
                className="px-4 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600"
              >
                {t('permissions.createPermission')}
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
          {permissions.map((permission) => (
            <li key={permission.id} className="px-6 py-4">
              {editingPermissionId === permission.id ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        {t('permissions.name')}
                      </label>
                      <input
                        type="text"
                        value={editingPermissionName}
                        onChange={(e) => handlePermissionNameChange(e.target.value)}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="e.g., manage_users"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        {t('permissions.action')}
                      </label>
                      <input
                        type="text"
                        value={editingPermissionAction}
                        onChange={(e) => handlePermissionActionChange(e.target.value)}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="e.g., create, read, update, delete, manage"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        {t('permissions.resource')} ({t('form.optional')})
                      </label>
                      <input
                        type="text"
                        value={editingPermissionResource}
                        onChange={(e) => handlePermissionResourceChange(e.target.value)}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="e.g., users, patients, roles"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        {t('permissions.description')} ({t('form.optional')})
                      </label>
                      <input
                        type="text"
                        value={editingPermissionDescription}
                        onChange={(e) => handlePermissionDescriptionChange(e.target.value)}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Brief description of this permission"
                      />
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleSavePermission(permission.id)}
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
                          {permission.name}
                        </h3>
                        {permission.description && (
                          <p className="text-sm text-gray-500">{permission.description}</p>
                        )}
                        <div className="mt-1 flex items-center space-x-4 text-xs text-gray-400">
                          <span>{t('permissions.action')}: <span className="font-medium">{permission.action}</span></span>
                          {permission.resource && (
                            <span>{t('permissions.resource')}: <span className="font-medium">{permission.resource}</span></span>
                          )}
                        </div>
                        <div className="mt-1 text-xs text-gray-400">
                          Created: {formatDate(permission.created_at)} |
                          Updated: {formatDate(permission.updated_at)}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditPermission(
                        permission.id,
                        permission.name,
                        permission.description || '',
                        permission.resource || '',
                        permission.action
                      )}
                      className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                    >
                      {t('actions.edit')}
                    </button>
                    <button
                      onClick={() => handleDeletePermission(permission.id, permission.name)}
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

export default PermissionsList;