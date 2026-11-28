'use strict';
const { app, BrowserWindow, ipcMain, Menu, screen, nativeTheme } = require('electron');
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

// Remember window size/position between runs (only reused if it is still on a connected screen).
const boundsFile = () => path.join(app.getPath('userData'), 'window.json');
function loadBounds() {
  try {
    const b = JSON.parse(fs.readFileSync(boundsFile(), 'utf8'));
    const visible = screen.getAllDisplays().some((d) => {
      const a = d.workArea;
      return b.x >= a.x - 50 && b.y >= a.y - 50 && b.x + 200 <= a.x + a.width && b.y + 100 <= a.y + a.height;
    });
    return visible ? b : null;
  } catch { return null; }
}

function createWindow() {
  const saved = SMOKE ? null : loadBounds();
  // Match the window's first paint to the chosen theme so there's no flash.
  let theme = 'dark';
  try { theme = JSON.parse(fs.readFileSync(storeFile(), 'utf8')).settings.theme || 'dark'; } catch {}
  const light = theme === 'light' || (theme === 'system' && !nativeTheme.shouldUseDarkColors);
  const win = new BrowserWindow({
    width: 1100, height: 800, minWidth: 760, minHeight: 600,
    ...(saved ? { x: saved.x, y: saved.y, width: saved.width, height: saved.height } : {}),
    icon: path.join(__dirname, 'src', 'icon.png'),
    show: false, backgroundColor: light ? '#f6f0e4' : '#0b1120', title: 'Vamos',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: !SMOKE, autoplayPolicy: 'no-user-gesture-required',
    },
  });
  win.loadFile(path.join(__dirname, 'src', 'index.html'), SMOKE ? { query: { smoke: '1' } } : undefined);
  // Test windows never make sound (they run while he's using his PC).
  if (SMOKE) win.webContents.setAudioMuted(true);
  if (SMOKE) require(process.env.VAMOS_AUDIT === '1' ? './scripts/audit-driver' : './scripts/smoke-driver')(win, app);
  else {
    win.once('ready-to-show', () => { if (saved && saved.maximized) win.maximize(); win.show(); });
    win.on('close', () => {
      try { fs.writeFileSync(boundsFile(), JSON.stringify({ ...win.getNormalBounds(), maximized: win.isMaximized() })); } catch {}
    });
  }
  // Keep all navigation inside the app.
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
}

Menu.setApplicationMenu(null);
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
