import { contextBridge, ipcRenderer } from 'electron';
import type { ElectronAPI } from './renderer/types/electron';

const electronAPI: ElectronAPI = {
  login: (credentials) => ipcRenderer.invoke('login', credentials),
  register: (credentials) => ipcRenderer.invoke('register', credentials),
  addPatient: (patient) => ipcRenderer.invoke('addPatient', patient),
  getPatient: (id) => ipcRenderer.invoke('getPatient', id),
  getAllPatients: () => ipcRenderer.invoke('getAllPatients'),
  updatePatient: (id, patient) => ipcRenderer.invoke('updatePatient', id, patient),
  deletePatient: (id) => ipcRenderer.invoke('deletePatient', id),
  createGuardian: (request) => ipcRenderer.invoke('createGuardian', request),
  getPatientWithGuardians: (patientId) => ipcRenderer.invoke('getPatientWithGuardians', patientId),
  updateGuardian: (request) => ipcRenderer.invoke('updateGuardian', request),
  createHistory: (request) => ipcRenderer.invoke('createHistory', request),
  getPatientHistories: (patientId) => ipcRenderer.invoke('getPatientHistories', patientId),
  updateHistory: (historyId, historyData) => ipcRenderer.invoke('updateHistory', historyId, historyData),
  deleteHistory: (historyId) => ipcRenderer.invoke('deleteHistory', historyId),
  getPatientHistorySummary: (patientId) => ipcRenderer.invoke('getPatientHistorySummary', patientId),
  getHistoryDetail: (historyId) => ipcRenderer.invoke('getHistoryDetail', historyId),
  getUsersWithRoles: () => ipcRenderer.invoke('get-users-with-roles'),
  getUsersByRole: (roleName: string) => ipcRenderer.invoke('get-users-by-role', roleName),
  getAllRoles: () => ipcRenderer.invoke('get-all-roles'),
  assignUserRole: (userId, roleId) => ipcRenderer.invoke('assign-user-role', { userId, roleId }),
  deleteUser: (userId) => ipcRenderer.invoke('delete-user', { userId }),
  getRolesWithPermissions: () => ipcRenderer.invoke('get-roles-with-permissions'),
  createRole: (roleData) => ipcRenderer.invoke('create-role', roleData),
  updateRole: (roleId, roleData) => ipcRenderer.invoke('update-role', roleId, roleData),
  deleteRole: (roleId) => ipcRenderer.invoke('delete-role', roleId),
  getAllPermissions: () => ipcRenderer.invoke('get-all-permissions'),
  createPermission: (permissionData) => ipcRenderer.invoke('create-permission', permissionData),
  updatePermission: (permissionId, permissionData) => ipcRenderer.invoke('update-permission', permissionId, permissionData),
  deletePermission: (permissionId) => ipcRenderer.invoke('delete-permission', permissionId)
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);