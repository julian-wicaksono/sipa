import { ipcMain } from 'electron';
import { PatientService } from '../services/patientService';
import { Patient } from '../types/patientTypes';

export function setupPatientHandler() {
  ipcMain.handle('addPatient', async (event, patient: Patient) => {
    try {
      return await PatientService.insertPatient(patient);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('getPatient', async (event, id: number) => {
    try {
      return await PatientService.getPatientByID(id);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('getAllPatients', async () => {
    try {
      return await PatientService.getAllPatients();
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('updatePatient', async (_, id: number, patient: Patient) => {
    try {
      return await PatientService.updatePatient(id, patient);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('deletePatient', async (_, id: number) => {
    try {
      return await PatientService.deletePatient(id);
    } catch (error: any) {
      throw error;
    }
  });
}