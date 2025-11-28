const { app, BrowserWindow } = require('electron');

// IMPORTANTE: Desactivar aceleración por hardware ANTES de crear la ventana
app.disableHardwareAcceleration();

function createWindow() {
  const win = new BrowserWindow({
    width: 1600,
    height: 900,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false, // Ajusta según tu configuración
    }
  });

  // Cargar tu aplicación React
  win.loadURL('http://localhost:5173'); // O el puerto que uses
  // O si es producción: win.loadFile('dist/index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});