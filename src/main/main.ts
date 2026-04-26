import { app, BrowserWindow, ipcMain, Menu } from "electron";
import path from "node:path";
import { setupHandlers } from "./handlers.ts";
import store from "./store.ts";


store.path.set('root',    path.join(import.meta.dirname,     '..', '..'));
store.path.set('src',     path.join(store.path.get('root'),  'src'));
store.path.set('themes',  path.join(store.path.get('root'),  'themes'));


function createWindow() {

  const win : BrowserWindow = new BrowserWindow({
    frame: false,
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(store.path.get('src'), 'preload', 'main.js')
    }
  });

  setupHandlers(win);

  win.loadFile(path.join(store.path.get('src'), 'renderer', 'index.html'));

  win.webContents.openDevTools();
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
