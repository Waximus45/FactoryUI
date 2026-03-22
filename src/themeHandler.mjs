import { ipcMain } from 'electron';
import fs from 'fs';
import path from 'path';

export function setupThemeHandlers() {
  ipcMain.handle('theme:load', async (e, name) => {
    if (/[<>:"/\\|?*]/.test(name)) return null;

    const themePath = path.join(global.path.themes, `${name}.json`);
    try {
      const data = await fs.promises.readFile(themePath, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      console.error('Error reading theme:', err);
      return null;
    }
  });

  ipcMain.handle('theme:list', async (e) => {
    try {
      const files = await fs.promises.readdir(global.path.themes);
      const themes = {};

      for (const file of files) {
        if (!/\.json$/.test(file)) continue;

        const name = file.replace(/\.json$/, '');

        try {
          const data = JSON.parse(
            await fs.promises.readFile(
              path.join(global.path.themes, file), 'utf-8'
            )
          );

          themes[name] = {
            name, displayName: data.name
          };
        } catch (err) {
          console.error('Error reading theme:', err);
        }
      }

      return themes;
    } catch (err) {
      console.error('Error getting list of themes:', err);
      return null;
    }
  });
}