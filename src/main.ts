import { app, BrowserWindow } from 'electron';
import * as path from 'path';
import { setupUserHandler } from './handler/userHandler';
import { setupPatientHandler } from './handler/patientHandler';
import { setupGuardianHandler } from './handler/guardianHandler';
import { setupHistoryHandler } from './handler/historyHandler';
import db from './helpers/databaseHelper';

let mainWindow: BrowserWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'renderer/index.html'));

  // Open DevTools in development
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }
}

app.whenReady().then(() => {
  createWindow();
  setupUserHandler();
  setupPatientHandler();
  setupGuardianHandler();
  setupHistoryHandler();
});

app.on('window-all-closed', () => {
  app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});