import { ipcMain } from 'electron';
import { HistoryService } from '../services/historyService';
import { CreateHistoryRequest } from '../types/historyTypes';

export function setupHistoryHandler() {
  ipcMain.handle('createHistory', async (_, request: CreateHistoryRequest) => {
    try {
      return await HistoryService.createHistory(request);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('getPatientHistories', async (_, patientId: number) => {
    try {
      return await HistoryService.getPatientHistories(patientId);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('updateHistory', async (_, historyId: number, historyData: any) => {
    try {
      return await HistoryService.updateHistory(historyId, historyData);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('deleteHistory', async (_, historyId: number) => {
    try {
      return await HistoryService.deleteHistory(historyId);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('getPatientHistorySummary', async (_, patientId: number) => {
    try {
      return await HistoryService.getPatientHistorySummary(patientId);
    } catch (error: any) {
      throw error;
    }
  });

  ipcMain.handle('getHistoryDetail', async (_, historyId: number) => {
    try {
      return await HistoryService.getHistoryDetail(historyId);
    } catch (error: any) {
      throw error;
    }
  });
}