import { app, BrowserWindow, Menu } from 'electron';
import path from 'path';

import { createWindow } from './src/mainwindow.js';

process.root = path.join(import.meta.dirname);

Menu.setApplicationMenu(null);

app.whenReady()
  .then(() => {
    createWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});