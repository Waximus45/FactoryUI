import { BrowserWindow, ipcMain } from "electron";

export function setupWindowHandlers(window : BrowserWindow) : void {

  ipcMain.on('window:close', () => window.close());
  ipcMain.on('window:minimize', () => window.minimize());
  ipcMain.on('window:maximize', () => {

    if (window.isMaximized())
      window.restore();
    else
      window.maximize();
  });
  window.on('maximize', () => window.webContents.send('window:state-change', { type: 'maximized' }));
  window.on('unmaximize', () => window.webContents.send('window:state-change', { type: 'unmaximized' }));
}
