const { contextBridge, ipcRenderer, ipcMain } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  
  getApps: () => ipcRenderer.invoke('get-apps'),
  getSettings: () => ipcRenderer.invoke('get-settings'),
  getEventBus: () => ipcRenderer.invoke('get-ebus'),
  launchApp: (path) => ipcRenderer.invoke('launch-app', path),
  hideSelf: () => ipcRenderer.invoke('self-hide')
  
});
