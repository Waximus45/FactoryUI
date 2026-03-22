import { BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { setupThemeHandlers } from './themeHandler.mjs';

export function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    frame: false,
    webPreferences: {
      // devTools: false,
      preload: path.join(global.path.src, 'preload.mjs'),
      contextIsolation: true,
      sandbox: false
    }
  });

  win.webContents.openDevTools();

  setupThemeHandlers();

  win.on('maximize', () => win.webContents.send('window:state-change', true));
  win.on('unmaximize', () => win.webContents.send('window:state-change', false));

  win.on('focus', () => win.webContents.send('window:focus-change', true));
  win.on('blur', () => win.webContents.send('window:focus-change', false));

  ipcMain.on('window:minimize', () => win.minimize());
  ipcMain.on('window:maximize', () => {
    if (win.isMaximized())
      win.restore();
    else
      win.maximize();
  });
  ipcMain.on('window:close', () => win.close());

  win.loadFile(path.join(global.path.public, 'index.html'));
}