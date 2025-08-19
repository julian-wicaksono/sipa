import React from 'react';
import { useUsersList } from './useUsersList';
import { useTranslation } from '../../translations';

interface UsersListProps {
  onBack: () => void;
}

const UsersList: React.FC<UsersListProps> = ({ onBack }) => {
  const { t } = useTranslation();
  const {
    users,
    roles,
    loading,
    error,
    message,
    editingUserId,
    selectedRole,
    loadUsers,
    handleEditUser,
    handleCancelEdit,
    handleRoleChange,
    handleSaveRole,
    handleDeleteUser,
    formatLastLogin
  } = useUsersList();

  if (loading) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">{t('users.management')}</h2>
        </div>
        <div className="text-center py-8">{t('users.loading')}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">{t('users.management')}</h2>
        </div>
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
        <button
          onClick={loadUsers}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          {t('messages.retry')}
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t('users.management')} ({users.length})</h2>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
        >
          {t('actions.back')}
        </button>
      </div>

      {message && (
        <div className={`p-3 rounded mb-4 ${message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}

      {users.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {t('users.noUsers')}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('users.username')}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('users.role')}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('users.lastLogin')}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('actions.action')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.id}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {user.username}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                    {editingUserId === user.id ? (
                      <div className="flex items-center space-x-2">
                        <select
                          value={selectedRole}
                          onChange={(e) => handleRoleChange(e.target.value)}
                          className="border border-gray-300 rounded px-2 py-1 text-sm"
                        >
                          <option value="">{t('users.assignRole')}</option>
                          {roles.map((role) => (
                            <option key={role.id} value={role.id}>
                              {role.name}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleSaveRole(user.id)}
                          className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600"
                        >
                          {t('actions.save')}
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="bg-gray-500 text-white px-2 py-1 rounded text-xs hover:bg-gray-600"
                        >
                          {t('actions.cancel')}
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.role?.name === 'admin' ? 'bg-purple-100 text-purple-800' :
                          user.role?.name === 'doctor' ? 'bg-blue-100 text-blue-800' :
                          user.role?.name === 'nurse' ? 'bg-green-100 text-green-800' :
                          user.role?.name === 'receptionist' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {user.role?.name || t('users.role')}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.last_login ? formatLastLogin(user.last_login) : t('users.lastLogin')}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-1">
                      {editingUserId === user.id ? null : (
                        <>
                          <button
                            onClick={() => handleEditUser(user.id, user.role_id)}
                            className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 transition-colors"
                          >
                            {t('users.assignRole')}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id, user.username)}
                            className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 transition-colors"
                          >
                            {t('actions.delete')}
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UsersList;