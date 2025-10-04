import { expect } from 'chai';
import sinon from 'sinon';
import fs from 'fs';
import { iconFind } from '../api/iconFind.mjs';

describe('findIcon', () => {
  
  let readdirSyncStub;
  let statSyncStub;
  let readFileSyncStub;
  let findIconInDirStub;

  beforeEach(() => {
    readdirSyncStub = sinon.stub(fs, 'readdirSync');
    statSyncStub = sinon.stub(fs, 'statSync');
    readFileSyncStub = sinon.stub(fs, 'readFileSync');
    findIconInDirStub = sinon.stub().callsFake((dir, iconName, extensions) => null);
  });

  afterEach(() => {
    readdirSyncStub.restore();
    statSyncStub.restore();
    readFileSyncStub.restore();
  });

  it('should return base64 encoded icon if found', () => {
    const iconName = 'aqemu.png';
    const iconPath = '/usr/share/icons/testicon.png';
    const iconData = 'fake-icon-data';

    findIconInDirStub.callsFake((dir, iconName, extensions) => iconPath);
    readFileSyncStub.withArgs(iconPath).returns(Buffer.from(iconData));

    const result = iconFind(iconName, findIconInDirStub);
    expect(result).to.equal(`data:image/png;base64,${Buffer.from(iconData).toString('base64')}`);
  });

  it('should return null if icon not found', () => {
    const iconName = 'nonexistenticon';

    findIconInDirStub.callsFake((dir, iconName, extensions) => null);

    const result = iconFind(iconName, findIconInDirStub);
    expect(result).to.be.null;
  });

  // Add more tests as necessary...
});
