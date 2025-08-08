const { app, BrowserWindow, Notification } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 655,
    resizable: false,
    icon: __dirname + '/assets/MyIcon.icns',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    }
  });

  mainWindow.loadFile('src/index.html');
}

app.whenReady().then(createWindow);
app.setName("Do Not Slouch!");

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

