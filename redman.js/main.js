const path = require('path');
const shell = require('shelljs');

const { 
    
    app, 
    Tray, 
    Menu, 
    dialog, 
    ipcMain,
    BrowserWindow

} = require('electron');

let tray;
let win;

function createWindow() {

    win = new BrowserWindow({
        width: 445,
        height: 125,
        icon: path.join(__dirname, 'icons', '256x256.png'),
        resizable: false,
        minimizable: false,
        hiddeable: true,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    win.loadFile('index.html')

    win.on('closed', () => {
        win = null;
    });

    win.on('blur', () => {
        win.hide();
    });

    const mainMenuTemplate = [
        
        {
            label: 'Leave',
            role: 'quit'
        },

        {
            label: 'Help',
            submenu: [
                {
                    label: 'About',
                    click: () => {
                        dialog.showMessageBox(win, {
                            type: 'info',
                            title: 'About',
                            message: 'rsp.redman - Red Light Controller',
                            detail: 'Version: 1.0.0',
                            icon: path.join(__dirname, '/icons/64x64.png')
                        });
                    }
                }
            ]
        }
    ];

    const mainMenu = Menu.buildFromTemplate(mainMenuTemplate);
    
    Menu.setApplicationMenu(mainMenu);
}

app.on('ready', () => {
    createWindow();
    createTray();
});

app.on('activate', function () {
    if (win === null) {
        createWindow();
    }
});

function createTray() {
    
    tray = new Tray(path.join(__dirname, '/icons/64x64.png'));
    
    const contextMenu = Menu.buildFromTemplate([
        { label: 'Show', click: () => { win.show(); } },
        { label: 'Hidde', click: () => { win.hide(); } },
        { label: 'Exit', click: () => { app.quit() } }
    ]);

    tray.setToolTip('rsp.redman - Red Light Controller');
    tray.setContextMenu(contextMenu);

    tray.on('click', () => {
        win.isVisible() ? win.hide() : win.show();
    });
}

ipcMain.on('set-warmness', (event, warmness) => {
    executeCommand(`xsct -c -d ${warmness}`);
});

ipcMain.on('app-action', (event, action, payload) => {
    if (action === 'hide') {
        win.hide();
    }
})
 
function executeCommand(command) {
    shell.exec(command, (code, stdout, stderr) => {
        if (code !== 0) {
            dialog.showErrorBox('Error', `Command execution failed: ${stderr}`);
            console.error(`Error executing command: ${stderr}`);
        } else {
            console.log(`Command executed successfully: ${stdout}`);
        }
    });
}
