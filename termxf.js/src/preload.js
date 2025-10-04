// preload.js
const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Example method, you can add more as needed
  sendToMain: (channel, data) => {
    ipcRenderer.send(channel, data);
  }
});
