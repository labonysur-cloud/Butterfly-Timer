// Preload script - currently empty but kept for security best-practices
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  minimize: () => ipcRenderer.invoke('minimize-window'),
  // future safe APIs can be exposed here
});
