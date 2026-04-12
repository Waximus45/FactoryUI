import { app, BrowserWindow, Menu } from "electron";
import path from "node:path";

const __dirname = import.meta.dirname;

function createWindow() {

  const win : BrowserWindow = new BrowserWindow({
    frame: false,
    width: 800,
    height: 600,
    webPreferences: {}
  });

  win.loadFile(path.join(__dirname, '../renderer/index.html'));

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