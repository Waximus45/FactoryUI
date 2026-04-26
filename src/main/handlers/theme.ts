import { BrowserWindow, ipcMain } from "electron";
import store from "../store.ts";
import path from "node:path";
import fs from "node:fs";

interface ThemeDescriptor {
  name : string;
  displayName : string;
}

async function handleListThemes() : Promise<Map<string, ThemeDescriptor> | null> {

  try {

    const files : Array<string> = await fs.promises.readdir(store.path.get('themes'));
    const themes : Map<string, ThemeDescriptor> = new Map;
    for (const file of files) {

      if (!/\.json$/.test(file)) continue;

      const name : string = file.replace(/\.json$/, '');
      try {

        const data = JSON.parse(
          await fs.promises.readFile(
            path.join(store.path.get('themes'), file), 'utf-8'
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
  const theme_path : string = path.join(store.path.get('themes'), `${name}.json`);
  try {
    const content : string = await fs.promises.readFile(theme_path, 'utf-8');
    return JSON.parse(content);
  } catch (e) {
    console.error('Error reading theme:', e);
    return null;
  }
}

export function setupThemeHandlers() : void {

  ipcMain.handle('theme:list', async (e) => await handleListThemes());
  ipcMain.handle('theme:read', async (e, name) => await handleReadTheme(name));
}
