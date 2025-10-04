import sinon from 'sinon';
import { expect } from 'chai';
import { desktopFileParse } from '../api/desktopFileParse.mjs';
import { iconFind } from '../api/iconFind.mjs';

describe('parseDesktopFile', () => {

  it('should parse Name, Exec, and Icon fields', () => {
    
const content = 
`[Desktop Entry]
Name=rsp.Qvmxf
Version= 1.0.1
Author=ropsoft <zaffpontoquarenta@gmail.com>
Comment=rsp.Qvmxf is the VM's Manager of @rspos - Aqemu 
Exec=/usr/bin/rsp.Qvmxf
Terminal=false
Type=Application
Icon=aqemu
StartupNotify=true
MimeType=application/x-aqemu;
Categories=System;Emulator;
Keywords=qt,qemu,front-end,emulator`;

    const icon64= iconFind('aqemu')
    const result = desktopFileParse(content);
    
    const expected = {
      id: "rsp.Qvmxf-ropsoft<zaffpontoquarenta@gmail.com>",
      name: 'rsp.Qvmxf',
      exec: '/usr/bin/rsp.Qvmxf',
      icon: icon64,
      type: 'Application',
      version: '1.0.1',
      categories: 'System;Emulator;'.split(';'),
      comment: "rsp.Qvmxf is the VM's Manager of @rspos - Aqemu",
      mimetype: 'application/x-aqemu;'.split(';'),
      author: 'ropsoft<zaffpontoquarenta@gmail.com>',
      hidden: false,
      priv: false,
      fav: true
    };

    // Check the expected properties individually, except the ones you want to ignore or check differently
    expect(result.id).to.equal(expected.id);
    expect(result.name).to.equal(expected.name);
    expect(result.exec).to.equal(expected.exec);
    expect(result.icon).to.equal(expected.icon);
    expect(result.type).to.equal(expected.type);
    expect(result.version).to.equal(expected.version);
    expect(result.categories).to.deep.equal(expected.categories);
    expect(result.comment).to.equal(expected.comment);
    expect(result.mimetype).to.deep.equal(expected.mimetype);
    expect(result.author).to.equal(expected.author);

    // Check the properties you want to allow for some variations or ignore
    expect(result.hidden).to.be.a('boolean'); // or other custom checks
    expect(result.priv).to.be.a('boolean'); // or other custom checks
    expect(result.fav).to.be.a('boolean'); // or other custom checks

    // .fav is true
    expect(result.fav).to.equal(expected.fav);
    expect(result.priv).to.equal(expected.priv)
    expect(result.hidden).to.equal(expected.hidden)

    sinon.restore();
    
  })

})
