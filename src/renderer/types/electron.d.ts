export interface ElectronAPI {
    login: (credentials: { username: string; password: string }) => Promise<{
      success: boolean;
      message?: string;
      username?: string;
      role?: string;
    }>;
    register: (credentials: { username: string; password: string }) => Promise<{
      success: boolean;
      message?: string;
    }>;
    addPatient: (patient: {
      fullname: string;
      nickname: string;
      birthdate: string;
      prefix: number;
      phone_number: string;
    }) => Promise<{
      success: boolean;
      message: string;
    }>;
    getPatient: (id: number) => Promise<{
      success: boolean;
      message: string;
      patient?: any;
    }>;
    getAllPatients: () => Promise<{
      success: boolean;
      message: string;
      patients: any[];
    }>;
    updatePatient: (id: number, patient: {
      fullname: string;
      nickname: string;
      birthdate: string;
      prefix: number;
      phone_number: string;
    }) => Promise<{
      success: boolean;
      message: string;
    }>;
    deletePatient: (id: number) => Promise<{
      success: boolean;
      message: string;
    }>;
    createGuardian: (request: {
      guardian: {
        fullname: string;
        occupation: string;
        phone_number: string;
      };
      patientId: number;
      relation: string;
    }) => Promise<{
      success: boolean;
      message: string;
      guardian?: any;
    }>;
    getPatientWithGuardians: (patientId: number) => Promise<{
      success: boolean;
      message: string;
      patient?: any;
      guardians?: any[];
    }>;
    updateGuardian: (request: {
      guardianId: number;
      guardian: {
        fullname: string;
        occupation: string;
        phone_number: string;
      };
      relation: string;
    }) => Promise<{
      success: boolean;
      message: string;
      guardian?: any;
    }>;
    createHistory: (request: {
      patientId: number;
      visitDate: string;
      symptoms: string;
      diagnosis: string;
      treatment: string;
      doctorId?: number;
    }) => Promise<{
      success: boolean;
      message: string;
      history?: any;
    }>;
    getPatientHistories: (patientId: number) => Promise<{
      success: boolean;
      message: string;
      histories: any[];
    }>;
    updateHistory: (historyId: number, historyData: {
      visitDate: string;
      symptoms: string;
      diagnosis: string;
      treatment: string;
      doctorId?: number;
    }) => Promise<{
      success: boolean;
      message: string;
    }>;
    deleteHistory: (historyId: number) => Promise<{
      success: boolean;
      message: string;
    }>;
    getPatientHistorySummary: (patientId: number) => Promise<{
      success: boolean;
      message: string;
      histories: any[];
    }>;
    getHistoryDetail: (historyId: number) => Promise<{
      success: boolean;
      message: string;
      history?: any;
      patient?: any;
    }>;
    getUsersWithRoles: () => Promise<{
      success: boolean;
      message?: string;
      users?: any[];
    }>;
    getUsersByRole: (roleName: string) => Promise<{
      success: boolean;
      message?: string;
      users?: any[];
    }>;
    getAllRoles: () => Promise<{
      success: boolean;
      message?: string;
      roles?: any[];
    }>;
    assignUserRole: (userId: number, roleId: number) => Promise<{
      success: boolean;
      message: string;
    }>;
    deleteUser: (userId: number) => Promise<{
      success: boolean;
      message: string;
    }>;
    getRolesWithPermissions: () => Promise<{
      success: boolean;
      message?: string;
      roles?: any[];
    }>;
    createRole: (roleData: { name: string; description?: string; permissionIds: number[] }) => Promise<{
      success: boolean;
      message: string;
    }>;
    updateRole: (roleId: number, roleData: { name: string; description?: string; permissionIds: number[] }) => Promise<{
      success: boolean;
      message: string;
    }>;
    deleteRole: (roleId: number) => Promise<{
      success: boolean;
      message: string;
    }>;
    getAllPermissions: () => Promise<{
      success: boolean;
      message?: string;
      permissions?: any[];
    }>;
    createPermission: (permissionData: { name: string; description?: string; resource?: string; action: string }) => Promise<{
      success: boolean;
      message: string;
    }>;
    updatePermission: (permissionId: number, permissionData: { name: string; description?: string; resource?: string; action: string }) => Promise<{
      success: boolean;
      message: string;
    }>;
    deletePermission: (permissionId: number) => Promise<{
      success: boolean;
      message: string;
    }>;
  }
  
  declare global {
    interface Window {
      electronAPI: ElectronAPI;
    }
  }