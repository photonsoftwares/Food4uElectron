// code for pagesize covert to width and
//Its final working code with printer choosing and width also

// main.js
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { PosPrinter } = require('electron-pos-printer');
const fs = require('fs');

const SETTINGS_PATH = path.join(app.getPath('userData'), 'printer-settings.json');

// Default settings structure:
// { kotPrinter, billPrinter, kotSize, billSize }
let printerSettings = {
  kotPrinter: '',
  billPrinter: '',
  onlinePrinter: '',
  kotSize: '58mm',
  billSize: '58mm',
  onlineSize: '58mm'
};

// Load saved settings if they exist
if (fs.existsSync(SETTINGS_PATH)) {
  try {
    const raw = fs.readFileSync(SETTINGS_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    printerSettings = {
      kotPrinter: parsed.kotPrinter || '',
      billPrinter: parsed.billPrinter || '',
      onlinePrinter: parsed.onlinePrinter || '',
      kotSize: parsed.kotSize || '58mm',
      billSize: parsed.billSize || '58mm',
      onlineSize: parsed.onlineSize || '58mm'
    };
  } catch (e) {
    console.error('Error parsing saved printer settings:', e);
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  // Change to your React dev URL or production build

  win.loadURL('https://food4u.photonsoftwares.com/'); //  http://103.148.165.246:3000/   //https://food4u.photonsoftwares.com/   // http://localhost:3000/

  win.webContents.getPrintersAsync().then(printers => {
    console.log('Installed Printers:', printers.map(p => p.name));
  });
}

// Helper: convert pageSize → width

// function pageSizeToWidth(size) {
//   return size === '80mm' ? '69mm' : '46mm';
// }

function pageSizeToWidth(size) {
  switch (size) {
    case '56mm':
      return '44mm';
    case '58mm':
      return '46mm';
    case '60mm':
      return '48mm';
    case '72mm':
      return '65mm';
    case '74mm':
      return '67mm';
    case '76mm':
      return '69mm';
    case '78mm':
      return '71mm';
    case '80mm':
      return '73mm';
    default:
      return '69mm'; // fallback
  }
}


ipcMain.on('print-receipt', (event, payload) => {
  const { type, data } = payload;

// Pick the printer name and pageSize from settings
const printerName = 
  type === 'kot' 
    ? printerSettings.kotPrinter 
    : type === 'online' 
      ? printerSettings.onlinePrinter
      : printerSettings.billPrinter;

const selectedSize = 
  type === 'kot' 
    ? printerSettings.kotSize 
    : type === 'online' 
      ? printerSettings.onlineSize 
      : printerSettings.billSize;
  if (!printerName) {
    console.error(`No printer set for ${type}`);
    return;
  }

  const width = pageSizeToWidth(selectedSize);

  PosPrinter.print(data, {
    printerName,
    silent: true,
    preview: false,
    margin: '0 0 0 0',
    timeOutPerLine: 3000,
    width,
    pageSize:"80mm",
    copies: 1
  }).catch(err => {
    console.error('Print error:', err);
  });

  

});

ipcMain.handle('get-printers', async () => {
  const win = BrowserWindow.getFocusedWindow();
  return await win.webContents.getPrintersAsync();
});

ipcMain.handle('save-printer-settings', async (_event, newSettings) => {
  printerSettings = {
    kotPrinter: newSettings.kotPrinter,
    billPrinter: newSettings.billPrinter,
    onlinePrinter: newSettings.onlinePrinter,
    kotSize: newSettings.kotSize,
    billSize: newSettings.billSize,
    onlineSize: newSettings.onlineSize,
  };
  try {
    fs.writeFileSync(SETTINGS_PATH, JSON.stringify(printerSettings, null, 2));
  } catch (e) {
    console.error('Failed to write printer settings:', e);
  }
  return true;
});

ipcMain.handle('load-printer-settings', async () => {
  return printerSettings;
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});



// making exe run this-    npx electron-packager . Food4You --platform=win32 --arch=x64 --overwrite
