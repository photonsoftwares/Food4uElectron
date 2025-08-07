// code for pageSize convert to width and
// Its final working code with printer choosing and width also

// preload.js

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getPrinters: () => ipcRenderer.invoke('get-printers'),
  loadPrinterSettings: () => ipcRenderer.invoke('load-printer-settings'),
  savePrinterSettings: (settings) => ipcRenderer.invoke('save-printer-settings', settings),
  triggerPrint: (payload) => ipcRenderer.send('print-receipt', payload)
});





// after printer error handling
// const { contextBridge, ipcRenderer } = require('electron');

// contextBridge.exposeInMainWorld('electronAPI', {
//   triggerPrint: (payload) => ipcRenderer.invoke('trigger-print', payload),
//   getPrinters: () => ipcRenderer.invoke('get-printers'),
//   savePrinterSettings: (settings) => ipcRenderer.invoke('save-printer-settings', settings),
//   loadPrinterSettings: () => ipcRenderer.invoke('load-printer-settings')
// });



// // preload.js
// const { contextBridge, ipcRenderer } = require('electron');

// contextBridge.exposeInMainWorld('electronAPI', {
//   getPrinters: () => ipcRenderer.invoke('get-printers'),
//   savePrinterSettings: (settings) => ipcRenderer.invoke('save-printer-settings', settings),
//   loadPrinterSettings: () => ipcRenderer.invoke('load-printer-settings'),
//   triggerPrint: (payload) => ipcRenderer.invoke('trigger-print', payload),
// });
