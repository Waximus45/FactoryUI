import { app, BrowserWindow, Menu } from 'electron';
import path from 'path';

import { createWindow } from './src/mainwindow.js';

global.path = {
  root:   path.join(import.meta.dirname),
  src:    path.join(import.meta.dirname, 'src'),
  public: path.join(import.meta.dirname, 'public')
};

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