import { BrowserWindow, ipcMain } from 'electron';
import path from 'path';

export function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    frame: false,
    webPreferences: {
      devTools: true,
      preload: path.join(global.path.src, 'preload.js'),
      contextIsolation: true
    }
  });

  win.webContents.openDevTools();

  // Окно развёрнуто
  win.on('maximize', () => win.webContents.send('window-state', true));
  // Окно больше не развёрнуто
  win.on('unmaximize', () => win.webContents.send('window-state', false));

  ipcMain.on('window-minimize', () => win.minimize());
  ipcMain.on('window-maximize', () => {
    if (win.isMaximized())
      win.restore();
    else
      win.maximize();
  });
  ipcMain.on('window-close', () => win.close());

  win.loadFile(path.join(global.path.public, 'index.html'));
}