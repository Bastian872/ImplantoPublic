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


// IP_EXCLURE_SAUVEGARDES_PACKAGE_V1
module.exports.packagerConfig = module.exports.packagerConfig || {};
const ipPreviousIgnore = module.exports.packagerConfig.ignore;
const ipBackupIgnore = /\.bak$/i;
module.exports.packagerConfig.ignore = Array.isArray(ipPreviousIgnore)
  ? [...ipPreviousIgnore, ipBackupIgnore]
  : ipPreviousIgnore ? [ipPreviousIgnore, ipBackupIgnore] : [ipBackupIgnore];
