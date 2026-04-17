import { app, BrowserWindow, ipcMain, Menu } from "electron";
import path from "node:path";
import { setupThemeHandlers, setupWindowHandlers } from "./handlers.ts";
import store from "./store.ts";


store.paths.set('root',     path.join(import.meta.dirname,      '../../'));
store.paths.set('main',     path.join(store.paths.get('root'),  'src/main/'));
store.paths.set('preload',  path.join(store.paths.get('root'),  'src/preload/'));
store.paths.set('renderer', path.join(store.paths.get('root'),  'src/renderer/'));
store.paths.set('themes',   path.join(store.paths.get('root'),  'themes/'));


function createWindow() {

  const win : BrowserWindow = new BrowserWindow({
    frame: false,
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(store.paths.get('preload'), 'main.js')
    }
  });

  setupThemeHandlers();
  setupWindowHandlers(win);

  win.loadFile(path.join(store.paths.get('renderer'), 'index.html'));

  win.webContents.openDevTools();
}

Menu.setApplicationMenu(null);

app.whenReady()
  .then(() => {

    createWindow();
    app.on('activate', () => {

      if (BrowserWindow.getAllWindows().length === 0)
        createWindow();
    });
  });

app.on('window-all-closed', () => {

  if (process.platform !== 'darwin')
    app.quit();
});