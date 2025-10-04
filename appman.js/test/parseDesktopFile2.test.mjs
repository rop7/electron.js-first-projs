import sinon from 'sinon';
import { expect } from 'chai';
import { desktopFileParse } from '../api/desktopFileParse.mjs';
import { iconFind } from '../api/iconFind.mjs';

describe('parseDesktopFile', () => {

  it('should parse Name, Exec, and Icon fields', () => {
    
const content = 
`[Desktop Entry]
Name=rsp.wifiman
Exec=/opt/rsp.wifiman/rsp.wifiman %U
Terminal=false
Type=Application
Icon=rsp.wifiman
StartupWMClass=rsp.wifiman
Comment=A Wifi connections management application
Categories=Settings;`;

    const icon64= iconFind('aqemu')
    const result = desktopFileParse(content);
    
    const expected = {
      id: "rsp.wifiman-unknown",
      name: 'rsp.wifiman',
      exec: '/opt/rsp.wifiman/rsp.wifiman %U',
      icon: icon64,
      type: 'Application',
      version: '100f',
      categories: 'Settings;'.split(';'),
      comment: "A Wifi connections management application",
      mimetype: [], //empty array
      author: 'unknown',
      hidden: true,
      priv: true,
      fav: true
    };

    // Check the expected properties individually, except the ones you want to ignore or check differently
    expect(result.id).to.equal(expected.id);
    expect(result.name).to.equal(expected.name);
    expect(result.exec).to.equal(expected.exec);
    expect(result.type).to.equal(expected.type);
    expect(result.version).to.equal(expected.version);
    expect(result.categories).to.deep.equal(expected.categories);
    expect(result.comment).to.equal(expected.comment);
    expect(result.mimetype).to.deep.equal(expected.mimetype);
    expect(result.author).to.equal(expected.author);

    // check is .icon is a string
    expect(result.icon).to.be.a('string');

    // Check the properties you want to allow for some variations or ignore
    expect(result.hidden).to.be.a('boolean'); // or other custom checks
    expect(result.priv).to.be.a('boolean'); // or other custom checks
    expect(result.fav).to.be.a('boolean'); // or other custom checks

    // .fav is true
    expect(result.hidden).to.equal(expected.hidden)
    expect(result.priv).to.equal(expected.priv)
    expect(result.fav).to.equal(expected.fav);

    sinon.restore();
    
  })

})
