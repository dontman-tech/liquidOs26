const { app, BrowserWindow, ipcMain, dialog, globalShortcut } = require('electron');
const path = require('path');
const fs = require('fs');
const chokidar = require('chokidar');
const MetadataService = require('./MetadataService');

let mainWindow;
let metadataService;
let watcher;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 840,
    minWidth: 1024,
    minHeight: 700,
    frame: false, // Custom glassy titlebar support
    titleBarStyle: 'hiddenInset',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false, // For direct high-performance IPC bridge in Power User setup
      webSecurity: false // Allow loading local audio files directly into Web Audio API
    },
    backgroundColor: '#0a0a0c'
  });

  // In production load file, in dev load Vite localhost
  const startUrl = process.env.VITE_DEV_SERVER_URL || \`file://\${path.join(__dirname, 'dist', 'index.html')}\`;
  mainWindow.loadURL(startUrl);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  registerGlobalHotkeys();
}

function registerGlobalHotkeys() {
  globalShortcut.register('MediaPlayPause', () => {
    if (mainWindow) mainWindow.webContents.send('media-shortcut', 'play-pause');
  });
  globalShortcut.register('MediaNextTrack', () => {
    if (mainWindow) mainWindow.webContents.send('media-shortcut', 'next');
  });
  globalShortcut.register('MediaPreviousTrack', () => {
    if (mainWindow) mainWindow.webContents.send('media-shortcut', 'previous');
  });
}

app.whenReady().then(() => {
  metadataService = new MetadataService();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
  if (watcher) watcher.close();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// ==========================================
// IPC HANDLERS FOR SENIOR ARCHITECT PLAYER
// ==========================================

// 1. Select Library Folder and Initialize Watcher
ipcMain.handle('select-library-folder', async (event) => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory'],
    title: 'Select Music Library Folder'
  });

  if (result.canceled || result.filePaths.length === 0) {
    return { canceled: true };
  }

  const folderPath = result.filePaths[0];
  
  // Setup Chokidar Watcher for dynamic folder scanning
  if (watcher) await watcher.close();
  watcher = chokidar.watch(folderPath, {
    ignored: /(^|[\/\\])\../, // ignore dotfiles
    persistent: true,
    depth: 10
  });

  watcher.on('add', async (filePath) => {
    if (/\.(mp3|flac|ogg|wav|m4a)$/i.test(filePath)) {
      const track = await metadataService.scanAndIndexFile(filePath);
      if (track && mainWindow) {
        mainWindow.webContents.send('library-updated', track);
      }
    }
  });

  // Scan initial files
  const findAudioFiles = (dir, fileList = []) => {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      if (fs.statSync(fullPath).isDirectory()) {
        findAudioFiles(fullPath, fileList);
      } else if (/\.(mp3|flac|ogg|wav|m4a)$/i.test(fullPath)) {
        fileList.push(fullPath);
      }
    }
    return fileList;
  };

  const audioFiles = findAudioFiles(folderPath);
  await metadataService.batchIndexFiles(audioFiles, (current, total) => {
    mainWindow.webContents.send('scan-progress', { current, total });
  });

  return { canceled: false, folderPath, count: audioFiles.length };
});

// 2. Fetch Tracks with Filters
ipcMain.handle('get-tracks', (event, filters) => {
  return metadataService.getTracks(filters);
});

// 3. Get Distinct Columns for iTunes Column Browser
ipcMain.handle('get-distinct-column', (event, column) => {
  return metadataService.getDistinctColumn(column);
});

// 4. Increment Play Count & Update Last Played
ipcMain.handle('increment-play-count', (event, id) => {
  metadataService.incrementPlayCount(id);
  return { success: true };
});

// 5. Toggle Favorite Status
ipcMain.handle('toggle-favorite', (event, id) => {
  const status = metadataService.toggleFavorite(id);
  return { success: true, isFavorite: status };
});

// 6. Update ID3 Tag Metadata
ipcMain.handle('update-metadata', (event, id, tags) => {
  const updatedTrack = metadataService.updateTrackMetadata(id, tags);
  return { success: true, track: updatedTrack };
});

// 7. Window Controls
ipcMain.on('window-control', (event, action) => {
  if (!mainWindow) return;
  if (action === 'minimize') mainWindow.minimize();
  if (action === 'maximize') {
    if (mainWindow.isMaximized()) mainWindow.unmaximize();
    else mainWindow.maximize();
  }
  if (action === 'close') mainWindow.close();
});
