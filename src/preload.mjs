import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('windowAPI', {
  onWindowStateChange: (callback) => ipcRenderer.on('window:state-change', (e, is_maximized) => callback(is_maximized)),
  onWindowFocusChange: (callback) => ipcRenderer.on('window:focus-change', (e, is_focused) => callback(is_focused)),
  minimize: () => ipcRenderer.send('window:minimize'),
  maximize: () => ipcRenderer.send('window:maximize'),
  close:    () => ipcRenderer.send('window:close')
});

contextBridge.exposeInMainWorld('themeAPI', {
  load: (name) => ipcRenderer.invoke('theme:load', name),
  list: () => ipcRenderer.invoke('theme:list')
});