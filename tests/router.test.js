// Runs the mobile app's router code (mobile-app/src/hotspot.ts) against a
// simulated MikroTik hotspot that serves the real pages from hotspot/.
// Needs `npm install` in mobile-app/ first (for the TypeScript compiler).
const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const HOTSPOT = path.join(ROOT, 'hotspot');
const APP = path.join(ROOT, 'mobile-app');
const BUILD = path.join(__dirname, '.build');

// Compile hotspot.ts + md5.ts to plain JavaScript.
execFileSync(
  process.execPath,
  [path.join(APP, 'node_modules', 'typescript', 'bin', 'tsc'), 'src/hotspot.ts', 'src/md5.ts',
    '--ignoreConfig', '--outDir', BUILD, '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck', '--lib', 'es2020,dom'],
  { cwd: APP, stdio: 'inherit' }
);
const hotspot = require(path.join(BUILD, 'hotspot.js'));

// RouterOS gives CHAP values as octal escapes. The challenge includes \134 (a backslash) on purpose.
const CHAP_ID = '\\357';
const CHAP_CHALLENGE = '\\123\\045\\201\\134';
const octal = (s) => s.replace(/\\([0-7]{3})/g, (_, o) => String.fromCharCode(parseInt(o, 8)));
const GOOD_CODE = '1df49z';

// A tiny version of RouterOS's page variables: $(name) and $(if name)…$(else)…$(endif).
function render(file, vars) {
  let t = fs.readFileSync(path.join(HOTSPOT, file), 'utf8');
  t = t.replace(/\$\(if ([^)]*)\)([\s\S]*?)\$\(endif\)/g, (m, cond, body) => {
    const parts = body.split('$(else)');
    const key = cond.trim().split(' ')[0];
    return vars[key] && !cond.includes('==') ? parts[0] : parts[1] || '';
  });
  return t.replace(/\$\(([a-z-]+)\)/g, (m, k) => (vars[k] !== undefined ? vars[k] : ''));
}

function startRouter() {
  let loggedIn = false;
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => (body += d));
    req.on('end', () => {
      const base = `http://127.0.0.1:${server.address().port}`;
      const vars = { 'chap-id': CHAP_ID, 'chap-challenge': CHAP_CHALLENGE, 'link-login-only': base + '/login', 'link-logout': base + '/logout' };
      const url = new URL(req.url, base);
      const status = () => render('status.html', { ...vars, username: GOOD_CODE, ip: '10.5.50.23', uptime: '5m', 'session-time-left': '1h41m', 'bytes-in-nice': '1 MiB', 'bytes-out-nice': '12 MiB' });
      if (url.pathname === '/login' && req.method === 'POST') {
        const f = new URLSearchParams(body);
        const expected = crypto.createHash('md5').update(Buffer.from(octal(CHAP_ID) + f.get('username') + octal(CHAP_CHALLENGE), 'latin1')).digest('hex');
        if (f.get('username') === GOOD_CODE && f.get('password') === expected) {
          loggedIn = true;
          return res.end(render('alogin.html', vars));
        }
        return res.end(render('login.html', { ...vars, error: 'invalid username or password', username: f.get('username') }));
      }
      if (url.pathname === '/login') return res.end(loggedIn ? status() : render('login.html', vars));
      if (url.pathname === '/status') return res.end(loggedIn ? status() : render('login.html', vars));
      if (url.pathname === '/logout') { loggedIn = false; return res.end(render('logout.html', { ...vars, username: GOOD_CODE })); }
      res.end('');
    });
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

test('app logs in, reads status and logs out', async (t) => {
  const server = await startRouter();
  t.after(() => server.close());
  const base = `127.0.0.1:${server.address().port}`;

  await assert.rejects(hotspot.login(base, 'wrong1', 'same'), /invalid username or password/);

  const st = await hotspot.login(base, ` ${GOOD_CODE} `, 'same');
  assert.strictEqual(st.loggedIn, true);
  assert.strictEqual(st.username, GOOD_CODE);
  assert.strictEqual(st.timeLeft, '1h41m');
  assert.strictEqual(st.ip, '10.5.50.23');

  await hotspot.logout(base);
  assert.deepStrictEqual(await hotspot.getStatus(base), { loggedIn: false });
});

test('unescapeJs decodes RouterOS octal escapes', () => {
  assert.strictEqual(hotspot.unescapeJs('\\357\\134'), '\u00ef\\');
});
