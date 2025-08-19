import { ipcMain } from 'electron';
import { GuardianService } from '../services/guardianService';
import { CreateGuardianRequest, UpdateGuardianRequest } from '../types/guardianTypes';

export function setupGuardianHandler() {
  ipcMain.handle('createGuardian', async (event, request: CreateGuardianRequest) => {
    try {
      return await GuardianService.createGuardian(request);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('getPatientWithGuardians', async (event, patientId: number) => {
    try {
      return await GuardianService.getPatientWithGuardians(patientId);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('updateGuardian', async (event, request: UpdateGuardianRequest) => {
    try {
      return await GuardianService.updateGuardian(request);
    } catch (error: any) {
      throw error;
    }
  });
}