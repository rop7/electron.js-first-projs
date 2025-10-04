import sinon from 'sinon';
import { expect } from 'chai';
import desktopAppsGet from '../api/desktopAppsGet.mjs';

describe('getApps', function () {
    
    this.timeout(9000);
    
    it('should return a list of mixed system and user apps with "wide" field', () => {
    
      const apps = desktopAppsGet();
    
      expect(apps).to.be.an('array');
      expect(apps).to.have.lengthOf.above(7);
      expect(apps[0]).to.have.property('wide');

      sinon.restore();
      
    });

});
