import fs from 'fs';

fs.watch(paths.SettingGeneralFilePath, async () => {

    const json = await fsPromises.readFile(paths.SettingGeneralFilePath);
    const data = JSON.parse(json);

    signalize('SettingGeneral', 'SettingGeneral JSON Changed', data);

});