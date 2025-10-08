const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow () {
  const win = new BrowserWindow({
    width: 360,
    height: 760,
    resizable: true,
    transparent: true, // allow the window to be transparent
    frame: false, // remove the native window frame so only the card shows
    backgroundColor: '#00000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    }
  });

  win.loadFile('index.html');
  // Optional: open DevTools for debugging
  // win.webContents.openDevTools();
}

app.whenReady().then(() => {
  // On Windows, set an AppUserModelID so the taskbar icon and notifications work correctly
  try {
    if (process.platform === 'win32') {
      app.setAppUserModelId('com.timer.butterfly');
    }
  } catch (e) {
    // ignore if not supported
  }

  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

// Handle minimize window
ipcMain.handle('minimize-window', () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) win.minimize();
});
