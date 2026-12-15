'use strict';

module.exports = {
  packagerConfig: {
    name: 'ImplantoPilot Demo',
    asar: true
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        authors: 'Bastian872',
        description: 'Prototype ImplantoPilot avec donnees fictives uniquement'
      }
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['win32']
    }
  ]
};
