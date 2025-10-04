const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false, // Disallow Node.js integration in the renderer process
      contextIsolation: true, // Enable context isolation
      webSecurity: false, // Enable web security
      sandbox: true, // Enable the sandbox
      allowRunningInsecureContent: false, // Ensure insecure content is not allowed
      contentSecurityPolicy: "default-src 'self' http://localhost:9000", // Example CSP
    }
  });

  win.loadFile(path.join(__dirname + '/index.html')); // Load your main HTML file  // Open DevTools
  //win.webContents.openDevTools();
}

app.on('ready', createWindow);
