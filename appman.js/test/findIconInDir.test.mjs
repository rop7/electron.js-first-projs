import { expect } from 'chai';
import sinon from 'sinon';
import fs from 'fs';
import path from 'path';
import { iconOnDirectoryFind } from '../api/iconOnDirectoryFind.mjs';

describe('findIconInDir', () => {
  
  let readdirSyncStub;
  let statSyncStub;

  beforeEach(() => {
    readdirSyncStub = sinon.stub(fs, 'readdirSync');
    statSyncStub = sinon.stub(fs, 'statSync');
  });

  afterEach(() => {
    readdirSyncStub.restore();
    statSyncStub.restore();
  });

  it('should return the full path of the icon if found', () => {
    const dir = '/usr/share/icons';
    const iconName = 'testicon';
    const extensions = ['.png', '.ico', '.svg', '.xpm'];
    const iconPath = path.join(dir, 'testicon.png');

    readdirSyncStub.withArgs(dir).returns(['testicon.png']);
    statSyncStub.withArgs(iconPath).returns({ isDirectory: () => false, isFile: () => true });

    const result = iconOnDirectoryFind(dir, iconName, extensions);
    expect(result).to.equal(iconPath);
  });

  it('should return null if icon not found', () => {
    const dir = '/usr/share/icons';
    const iconName = 'nonexistenticon';
    const extensions = ['.png', '.ico', '.svg', '.xpm'];

    readdirSyncStub.withArgs(dir).returns([]);
    statSyncStub.returns({ isDirectory: () => false, isFile: () => false });

    const result = iconOnDirectoryFind(dir, iconName, extensions);
    expect(result).to.be.null;
  });

  // Add more tests as necessary...
});
