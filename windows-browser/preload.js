const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopBrowser', {
  minimize: () => ipcRenderer.invoke('window:minimize'),
  maximize: () => ipcRenderer.invoke('window:maximize'),
  close: () => ipcRenderer.invoke('window:close'),
  getConfig: () => ipcRenderer.invoke('config:get'),
  saveConfig: (next) => ipcRenderer.invoke('config:save', next),
  listExtensions: () => ipcRenderer.invoke('extensions:list'),
  installStoreExtension: (urlOrId) => ipcRenderer.invoke('extensions:installStore', urlOrId),
  loadExtension: () => ipcRenderer.invoke('extensions:load'),
  removeExtension: (id) => ipcRenderer.invoke('extensions:remove', id),
});
