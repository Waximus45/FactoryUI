import { BrowserWindow } from 'electron';
import path from 'path';

export function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    frame: false,
    webPreferences: {
      devTools: false
    }
  });

  win.loadFile(path.join(process.root, 'public', 'index.html'));
}