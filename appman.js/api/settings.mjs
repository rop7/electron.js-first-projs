import RspUserSettings from "./RspUserSettings.mjs"
import packageJson from '../package.json' with { type: 'json' };

const settingsDir = packageJson.name.replace('rsp.', '');
const settingFiles = packageJson.settingFiles;

console.log('Setting Directory', settingsDir)
console.log('Setting Files', settingFiles)

let settingsGeneral = new RspUserSettings(settingsDir, settingFiles[0]);
let settingsOverset = new RspUserSettings(settingsDir, settingFiles[1]);

console.log('Setting General', settingsGeneral)
console.log('Setting Overset', settingsOverset)

export {
    settingsGeneral,
    settingsOverset
};