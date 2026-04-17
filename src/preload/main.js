const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld('windowAPI', {
  close: () => ipcRenderer.send('window:close'),
  minimize: () => ipcRenderer.send('window:minimize'),
  maximize: () => ipcRenderer.send('window:maximize'),
  onStateChanged: (callback) => ipcRenderer.on('window:state-change', (e, state) => callback(state))
});

contextBridge.exposeInMainWorld('themeAPI', {
  list: () => ipcRenderer.invoke('theme:list'),
  read: (name) => ipcRenderer.invoke('theme:read', name),
});