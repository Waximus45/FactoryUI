import { app, BrowserWindow, Menu } from 'electron';
import path from 'path';
import fs from 'fs';

import { createWindow } from './src/window.mjs';

global.path = {
  root:     path.join(import.meta.dirname),
  src:      path.join(import.meta.dirname, 'src'),
  public:   path.join(import.meta.dirname, 'public'),
  plugins:  path.join(import.meta.dirname, 'plugins'),
  themes:   path.join(import.meta.dirname, 'themes'),
};

if (!fs.existsSync(global.path.plugins)) {
  fs.mkdirSync(global.path.plugins, { recursive: true });
}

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