'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { decrypt } = require('./secure-vault');

// Diagnostic strictement en lecture seule. Aucune restauration ni suppression automatique.
// Conserve les trois premiers resultats et leur format pour compatibilite.
function inspectRecovery(file, password) {
  if (typeof file !== 'string' || !file || typeof password !== 'string') {
    throw new Error('Parametres de diagnostic invalides');
  }
  const candidates = [file, file + '.previous', file + '.tmp'];
  const dir = path.dirname(file);
  const prefix = path.basename(file) + '.previous.';
  if (fs.existsSync(dir)) {
    const archives = fs.readdirSync(dir)
      .filter(name => name.startsWith(prefix) && /^\d+\.bak$/.test(name.slice(prefix.length)))
      .sort((a, b) => b.localeCompare(a));
    for (const name of archives) candidates.push(path.join(dir, name));
  }
  return candidates.map(filename => {
    if (!fs.existsSync(filename)) return { filename, present: false, valid: false };
    try {
      const stat = fs.lstatSync(filename);
      if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 1024 * 1024 * 1024) {
        return { filename, present: true, valid: false };
      }
      const bytes = decrypt(fs.readFileSync(filename), password);
      return {
        filename,
        present: true,
        valid: bytes.subarray(0, 16).equals(Buffer.from('SQLite format 3\0')),
        size: bytes.length
      };
    } catch {
      return { filename, present: true, valid: false };
    }
  });
}
module.exports = { inspectRecovery };
