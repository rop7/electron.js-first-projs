  fs.watch(paths.DesktopSystemFilesDirectoryPath, async () => {

    const files = await fsPromises.readdir(paths.DesktopSystemFilesDirectoryPath);

    signalize('DesktopSystemFiles', 'DesktopSystemFiles JSON Changed', data);

  })

