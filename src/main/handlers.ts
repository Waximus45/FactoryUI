import { ipcMain, type BrowserWindow } from "electron";
import fs from "fs";
import store from "./store.ts";
import path from "path";

export function setupThemeHandlers() : void {

  ipcMain.handle('theme:list', async (e) => await handleListThemes());
  ipcMain.handle('theme:read', async (e, name) => await handleReadTheme(name));
}

interface ThemeDescriptor {
  name : string;
  displayName : string;
}

async function handleListThemes() : Promise<Map<string, ThemeDescriptor> | null> {

  try {

    const files : Array<string> = await fs.promises.readdir(store.paths.get('themes'));
    const themes : Map<string, ThemeDescriptor> = new Map;
    for (const file of files) {

      if (!/\.json$/.test(file)) continue;

      const name : string = file.replace(/\.json$/, '');
      try {

        const data = JSON.parse(
          await fs.promises.readFile(
            path.join(store.paths.get('themes'), file), 'utf-8'
          )
        );
        themes.set(name, { name, displayName: data.name });
      } catch (e) {

        console.error('Error reading theme:', e);
      }
    }
    return themes;
  } catch (e) {

    console.error('Error getting list of themes:', e);
    return null;
  }
}

async function handleReadTheme(name : string) : Promise<Object | null> {

  if (/[<>:"/\\|?*]/.test(name)) return null;
  const theme_path : string = path.join(store.paths.get('themes'), `${name}.json`);
  try {
    const content : string = await fs.promises.readFile(theme_path, 'utf-8');
    return JSON.parse(content);
  } catch (e) {
    console.error('Error reading theme:', e);
    return null;
  }
}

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