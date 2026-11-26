'use strict';
const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

// Smoke-test mode: runs hidden (never shown on any screen), with its own throwaway data folder.
const SMOKE = process.env.VAMOS_SMOKE === '1';
if (SMOKE) app.setPath('userData', path.join(app.getPath('temp'), 'vamos-smoke-' + process.pid));

const storeFile = () => path.join(app.getPath('userData'), 'progress.json');

ipcMain.handle('store:load', () => {
  try { return JSON.parse(fs.readFileSync(storeFile(), 'utf8')); } catch { return null; }
});
ipcMain.handle('store:save', (_e, data) => {
  const f = storeFile();
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f + '.tmp', JSON.stringify(data, null, 1));
  fs.renameSync(f + '.tmp', f);
  return true;
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1100, height: 800, minWidth: 760, minHeight: 600,
    show: false, backgroundColor: '#0f172a', title: 'Vamos',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, nodeIntegration: false, sandbox: true,
    },
  });
  win.loadFile(path.join(__dirname, 'src', 'index.html'), SMOKE ? { query: { smoke: '1' } } : undefined);
  if (SMOKE) require('./scripts/smoke-driver')(win, app);
  else win.once('ready-to-show', () => win.show());
  // Keep all navigation inside the app.
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
}

Menu.setApplicationMenu(null);
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
