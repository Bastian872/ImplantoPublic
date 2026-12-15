'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { encrypt } = require('../src/secure-vault');
const { inspectRecovery } = require('../src/recovery-check');

const password = 'TestPassword123!';
const sqliteHeader = Buffer.concat([Buffer.from('SQLite format 3\0'), Buffer.alloc(100)]);

test('diagnostic des archives chiffrées sans modification des fichiers', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'implantopilot-recovery-'));
  try {
    const file = path.join(dir, 'demo-encrypted.ipv');
    const previous = file + '.previous';
    const archive = file + '.previous.123456789.bak';
    fs.writeFileSync(file, encrypt(sqliteHeader, password));
    fs.writeFileSync(previous, encrypt(sqliteHeader, password));
    fs.writeFileSync(archive, encrypt(sqliteHeader, password));
    const before = [file, previous, archive].map(f => fs.readFileSync(f));
    const result = inspectRecovery(file, password);
    assert.equal(result.length, 4);
    assert.deepEqual(result.slice(0, 3).map(x => x.filename), [file, previous, file + '.tmp']);
    assert.equal(result[2].present, false);
    assert.equal(result[3].filename, archive);
    assert.equal(result.filter(x => x.valid).length, 3);
    [file, previous, archive].forEach((f, i) => assert.deepEqual(fs.readFileSync(f), before[i]));
    assert.ok(inspectRecovery(file, 'WrongPassword123!').every(x => !x.valid));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('diagnostic sans coffre : aucune restauration automatique', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'implantopilot-empty-'));
  try {
    const file = path.join(dir, 'missing.ipv');
    const result = inspectRecovery(file, password);
    assert.equal(result.length, 3);
    assert.ok(result.every(x => !x.present && !x.valid));
    assert.equal(fs.existsSync(file), false);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
