const path = require('path');

const {

    app,
    shell,
    ipcMain,
    BrowserWindow,
    Notification,
    globalShortcut

} = require('electron');

const { Socket } = require('rsp.js');

let win;
let apps;

app.on('ready', () => {

    const sock = Socket.connect('rsp.appman');

    if (!sock) {
        return;
    }

    initialize(sock)

});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
        loadWindow();
    }
});

function initialize (sock) {
    createWindow();
    loadWindow();
    loadIpcHandlers();
    loadWindowHandlers();
    loadShortcutHandlers();
    loadEbusConnectionHandlers();
}

function createWindow() {

    console.log('Creating Window Instance');
    
    win = new BrowserWindow({
        width: 1200,
        height: 800,
        frame: false,
        transparent: true,
        icon: path.join(__dirname, 'icons', '256x256.png'),
        webPreferences: {
            disableSecurity: true,
            nodeIntegration: true,
            contextIsolation: true,
            lastWebPreferences: true,
            enableBlinkFeatures: true,
            allowRunningInsecureContent: true,
            preload: path.join(__dirname, 'preload.js')
        }
    });
}

function loadWindow() {

    console.log('Loading Window Instance');
    
    win.maximize();
    
    win.loadFile(path.join(__dirname, 'index.html'));

    if (process.env.NODE_ENV === 'development') {
        win.webContents.openDevTools();
    }
}

function loadShortcutHandlers() {
    console.log('Loading Shortcut event handlers');

    globalShortcut.register('Control+Space', () => {
        win.isVisible() ? win.hide() : win.show();
    });
}

function loadWindowHandlers() {
    console.log('Loading Window event handlers');
    
    win.on('closed', () => {
        win = null;
    });

    win.on('blur', () => {
        win.hide();
    });
}

function loadIpcHandlers() {

    ipcMain.handle('get-apps', async () => {
        console.log('Loading get-apps handler');

        try {
            let getDesktopApps = await import('../api/desktopAppsGet.mjs');
            getDesktopApps = getDesktopApps.desktopAppsGet;

            apps = await getDesktopApps();
            return apps;
        } catch (error) {
            console.error('Error in get-apps handler:', error);
        }
    });

    ipcMain.handle('get-settings', async () => {
        console.log('Loading get-settings handler');

        try {
            const { settingsGeneral } = await import('../api/settings.mjs');
            return settingsGeneral;
        } catch (error) {
            console.error('Error in get-settings handler:', error);
        }
    });

    ipcMain.handle('get-ebus', async () => {
        console.log('Loading get-ebus handler');
        return Socket;
    });

    ipcMain.handle('launch-app', async (event, path) => {
        console.log('Loading launch-app handler');

        try {
            await shell.openPath(path);
        } catch (error) {
            console.error('Error in launch-app handler:', error);
        }
    });

    ipcMain.handle('self-hide', () => {
        win.hide();
    });
}

function loadEbusConnectionHandlers () {

    console.log('Loading DBus event handlers');

    Socket.on('io.rsp.ebus.appman.*', (ebus) => {
        
        console.log('Received DBus event:', ebus);

        ebus.handle('DesktopFilesChange', (event) => {
            console.log('Received DBus event:', event);
        });

        ebus.handle('SettingsGeneralChange', (event) => {
            console.log('Received DBus event:', event);
        });

        ebus.handle('SettingsOversetChange', (event) => {
            console.log('Received DBus event:', event);
        });

        console.log('Received DBus notification:', event);
        
        // Show notification in Electron
        const notification = new Notification({
            title: 'DBus Notification',
            body: event
        });

        notification.show();
    });

    // Example of emitting an event
    setInterval(() => {
        Socket.emit('some-event', 'Some data');
    }, 1000);
}

app.commandLine.appendSwitch('force_high_performance_gpu', true);
app.commandLine.appendSwitch('disable-site-isolation-trials', true);
