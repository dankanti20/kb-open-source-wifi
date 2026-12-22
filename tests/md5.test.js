// Checks the portal's MD5 (used for CHAP login) against Node's built-in MD5.
const test = require('node:test');
const assert = require('node:assert');
const crypto = require('node:crypto');
const path = require('node:path');
const { hexMD5 } = require(path.join(__dirname, '..', 'hotspot', 'md5.js'));

test('hexMD5 of empty string', () => {
  assert.strictEqual(hexMD5(''), 'd41d8cd98f00b204e9800998ecf8427e');
});

test('hexMD5 matches Node for random 8-bit strings', () => {
  for (let n = 0; n < 300; n++) {
    let s = '';
    for (let i = 0; i < n; i++) s += String.fromCharCode((Math.random() * 256) | 0);
    const ref = crypto.createHash('md5').update(Buffer.from(s, 'latin1')).digest('hex');
    assert.strictEqual(hexMD5(s), ref, `length ${n}`);
  }
});
