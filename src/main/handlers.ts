import type { BrowserWindow } from "electron";
import { setupThemeHandlers } from "./handlers/theme.ts";
import { setupWindowHandlers } from "./handlers/window.ts";

export function setupHandlers(window : BrowserWindow) : void {

  setupThemeHandlers();
  setupWindowHandlers(window);
}
