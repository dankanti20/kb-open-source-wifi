// Talks to the MikroTik hotspot that runs the KB Open Source login pages.
// The pages include small data blocks (window.KB_LOGIN / window.KB_STATUS)
// that this file reads.
import { hexMD5 } from './md5';

export type Status = {
  loggedIn: boolean;
  username?: string;
  ip?: string;
  uptime?: string;
  timeLeft?: string;
  bytesIn?: string;
  bytesOut?: string;
};

const TIMEOUT_MS = 8000;

function clean(base: string): string {
  let b = base.trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(b)) b = 'http://' + b;
  return b;
}

async function get(url: string, init?: RequestInit): Promise<string> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...init, signal: ctrl.signal, headers: { 'Cache-Control': 'no-cache', ...(init?.headers || {}) } });
    return await res.text();
  } finally {
    clearTimeout(t);
  }
}

// Turns a JavaScript string literal body like \357\123 into real characters.
export function unescapeJs(s: string): string {
  return s.replace(/\\(?:([0-7]{1,3})|x([0-9a-fA-F]{2})|([\s\S]))/g, (_, o, h, c) =>
    o !== undefined ? String.fromCharCode(parseInt(o, 8) & 0xff) : h !== undefined ? String.fromCharCode(parseInt(h, 16)) : c
  );
}

// Reads `window.NAME = { key: 'value', flag: true }` from a page.
export function readBlock(html: string, name: string): Record<string, string | boolean> | null {
  const m = html.match(new RegExp('window\\.' + name + '\\s*=\\s*\\{([\\s\\S]*?)\\};'));
  if (!m) return null;
  const out: Record<string, string | boolean> = {};
  const re = /(\w+)\s*:\s*(?:'((?:[^'\\]|\\.)*)'|(true|false))/g;
  let p: RegExpExecArray | null;
  while ((p = re.exec(m[1]))) out[p[1]] = p[3] !== undefined ? p[3] === 'true' : unescapeJs(p[2]);
  return out;
}

function readError(html: string): string | null {
  const m = html.match(/class="alert"[^>]*>([\s\S]*?)<\/div>/);
  const text = m ? m[1].replace(/<[^>]+>/g, '').trim() : '';
  return text || null;
}

function toStatus(b: Record<string, string | boolean>): Status {
  const s = (k: string) => (typeof b[k] === 'string' ? (b[k] as string) : undefined);
  return { loggedIn: b.loggedIn === true, username: s('username'), ip: s('ip'), uptime: s('uptime'), timeLeft: s('timeLeft'), bytesIn: s('bytesIn'), bytesOut: s('bytesOut') };
}

export async function getStatus(base: string): Promise<Status> {
  const html = await get(clean(base) + '/status');
  const b = readBlock(html, 'KB_STATUS');
  return b ? toStatus(b) : { loggedIn: false };
}

export async function login(base: string, code: string, passwordMode: 'same' | 'blank'): Promise<Status> {
  const root = clean(base);
  const username = code.replace(/\s+/g, '');
  const plain = passwordMode === 'blank' ? '' : username;

  // 1. Open the login page to get the CHAP values (if the router uses CHAP).
  const page = await get(root + '/login');
  const already = readBlock(page, 'KB_STATUS');
  if (already?.loggedIn === true) return toStatus(already);
  const info = readBlock(page, 'KB_LOGIN');
  if (!info) throw new Error("Can't find the KB Open Source login page. Check the router address in Settings.");

  const chapId = String(info.chapId || '');
  const chapChallenge = String(info.chapChallenge || '');
  const loginUrl = String(info.loginUrl || '') || root + '/login';
  const password = chapId ? hexMD5(chapId + plain + chapChallenge) : plain;

  // 2. Send the code.
  const body = 'username=' + encodeURIComponent(username) + '&password=' + encodeURIComponent(password) + '&dst=&popup=false';
  const reply = await get(loginUrl, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });

  const err = readBlock(reply, 'KB_LOGIN') ? readError(reply) : null;
  if (err) throw new Error(err);

  // 3. Confirm with the status page.
  const status = await getStatus(root);
  if (!status.loggedIn) throw new Error('The router did not accept this code. Check it and try again.');
  return status;
}

export async function logout(base: string): Promise<void> {
  await get(clean(base) + '/logout?erase-cookie=true');
}
