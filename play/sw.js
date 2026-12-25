/* Game Room: the worker. It gives a game its files. They lie on the server and on the device scrambled; here they are
   opened, in memory only, with the key that the page put away after the login (room.js).
   Nothing of a game can be opened before that: every address in here then leads to the door.

   build.js fills in the build, the shell (the files of the door itself) and room.js. */
'use strict';
const BUILD = '98531551c23f', SHELL = ["index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","icons/favicon.png","fonts/bricolage-grotesque-latin.woff2","fonts/rubik-latin.woff2"];
/* Game Room: the lock. The same code runs in the page (index.html) and in the worker (sw.js); build.js puts it into both.

   Every file of every game lies on the server scrambled (AES-256-GCM). The key of a file stands in the list, and the list
   is scrambled too. What opens the list is a private key that lies in gate.json, itself scrambled with a key made from the
   login and the password (PBKDF2). So the server holds nothing readable, and nothing that was typed is ever sent. */
const Room = (() => {
  'use strict';
  const S = crypto.subtle, te = new TextEncoder(), td = new TextDecoder();
  const un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const EC = {name: 'ECDH', namedCurve: 'P-256'}, NIL = new Uint8Array(12);     // no counter is needed: no key is used twice
  const joined = (...parts) => { const all = parts.map(p => new Uint8Array(p)), out = new Uint8Array(all.reduce((n, p) => n + p.length, 0)); let at = 0; for (const p of all) { out.set(p, at); at += p.length; } return out; };

  /* A phone writes "River Lamp" where "river-lamp" was meant. Capital letters, spaces and signs between words do not count. */
  const plainly = text => String(text).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
  const typed = (login, password) => te.encode(plainly(login) + '\n' + plainly(password));

  async function openBox(raw, iv, box) {
    return S.decrypt({name: 'AES-GCM', iv}, await S.importKey('raw', raw, 'AES-GCM', false, ['decrypt']), box);
  }

  /* the login and the password -> the private key of this room, or null when they are not right */
  async function openDoor(gate, login, password) {
    const base = await S.importKey('raw', typed(login, password), 'PBKDF2', false, ['deriveBits']);
    const raw = await S.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: un64(gate.salt), iterations: gate.rounds}, base, 256);
    for (const door of gate.doors) {
      try { return JSON.parse(td.decode(await openBox(raw, un64(door.iv), un64(door.box)))); } catch (error) { /* another login's door, or a wrong password */ }
    }
    return null;
  }

  /* the list of games and files; throws when this key does not fit (the password was changed) */
  async function openList(gate, key, bytes) {
    const from = un64(gate.list.from);
    const shared = await S.deriveBits({name: 'ECDH', public: await S.importKey('raw', from, EC, false, [])},
      await S.importKey('jwk', key, EC, false, ['deriveBits']), 256);
    const raw = await S.digest('SHA-256', joined(shared, from, te.encode('game room list 1')));
    return JSON.parse(td.decode(await unzip(await openBox(raw, NIL, bytes), gate.list.size)));
  }

  /* a file of the list: [name on the server, key, size, 1 when it is zipped, number of its type] */
  async function openFile(entry, bytes) {
    const data = await openBox(un64(entry[1]), NIL, bytes);
    return entry[3] ? unzip(data, entry[2]) : data;
  }

  async function unzip(data, size) {
    if (typeof DecompressionStream === 'function') return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    return inflate(new Uint8Array(data).subarray(10), size).buffer;             // an iPhone before iOS 16.4 has no unzipper of its own
  }

  /* unzipper for old browsers (RFC 1951); size: the bytes that must come out */
  function inflate(src, size) {
    const out = new Uint8Array(size);
    let at = 0, bit = 0, hold = 0, o = 0;
    const need = n => { while (bit < n) { hold |= (src[at++] || 0) << bit; bit += 8; } };
    const bits = n => { if (!n) return 0; need(n); const v = hold & ((1 << n) - 1); hold >>>= n; bit -= n; return v; };
    const table = lens => {                                                    // canonical Huffman: how many codes of each length, and the signs in order
      const count = new Uint16Array(16), from = new Uint16Array(16), signs = new Uint16Array(lens.length);
      for (const l of lens) count[l]++;
      count[0] = 0;
      for (let i = 1; i < 16; i++) from[i] = from[i - 1] + count[i - 1];
      lens.forEach((l, s) => { if (l) signs[from[l]++] = s; });
      return {count, signs};
    };
    const sign = t => { let code = 0, first = 0, index = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const n = t.count[l]; if (code - n < first) return t.signs[index + code - first]; index += n; first = (first + n) << 1; code <<= 1; } throw new Error('a file is damaged'); };
    const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
    const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
    for (let last = 0; !last;) {
      last = bits(1);
      const kind = bits(2);
      if (kind === 0) {
        hold = 0; bit = 0;
        const n = src[at] | src[at + 1] << 8;
        at += 4; out.set(src.subarray(at, at + n), o); at += n; o += n;
        continue;
      }
      if (kind === 3) throw new Error('a file is damaged');
      let lit, dist;
      if (kind === 1) {
        lit = table(Uint8Array.from({length: 288}, (_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)); dist = table(new Uint8Array(30).fill(5));
      } else {
        const nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, cl = new Uint8Array(19), lens = new Uint8Array(nl + nd);
        for (let i = 0; i < nc; i++) cl[[16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15][i]] = bits(3);
        const ct = table(cl);
        for (let i = 0; i < nl + nd;) {
          const s = sign(ct);
          if (s < 16) { lens[i++] = s; continue; }
          const v = s === 16 ? lens[i - 1] : 0, n = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7);
          lens.fill(v, i, i + n); i += n;
        }
        lit = table(lens.subarray(0, nl)); dist = table(lens.subarray(nl));
      }
      for (;;) {
        const s = sign(lit);
        if (s < 256) { out[o++] = s; continue; }
        if (s === 256) break;
        const n = LB[s - 257] + bits(LX[s - 257]), d = sign(dist), back = DB[d] + bits(DX[d]);
        if (back > o || o + n > size) throw new Error('a file is damaged');
        for (let i = 0; i < n; i++, o++) out[o] = out[o - back];
      }
    }
    if (o !== size) throw new Error('a file is damaged');
    return out;
  }

  return {openDoor, openList, openFile, unzip, inflate, plainly};
})();

const SCOPE = self.registration.scope, HERE = new URL(SCOPE).pathname;          // ends with "/"
const DOOR = SCOPE + 'index.html';
const SHELL_CACHE = 'game-room:' + HERE + 'shell:' + BUILD, KEY_CACHE = 'game-room:' + HERE + 'key', FILE_CACHE = 'game-room:' + HERE + 'files';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await Promise.all(SHELL.map(async path => {
      const answer = await fetch(SCOPE + path, {cache: 'reload'});
      const bytes = await answer.arrayBuffer();                                 // an error answer, too: while three that are marked no-store lie unread, Chromium sends no more requests of a worker
      if (!answer.ok) throw new Error(path + ': ' + answer.status);
      await cache.put(SCOPE + path, new Response(bytes, {headers: {'Content-Type': answer.headers.get('Content-Type') || 'application/octet-stream'}}));
    }));
    await self.skipWaiting();                                                   // the door is small, and no game runs in it
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const mine = 'game-room:' + HERE + 'shell:';
    for (const name of await caches.keys()) if (name.startsWith(mine) && name !== SHELL_CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});

/* ---------- the open list ---------- */
let room = null, opening = null;
function theRoom() {
  if (room) return Promise.resolve(room);
  if (!opening) {
    opening = (async () => {
      const cache = await caches.open(KEY_CACHE);
      const [key, gate, list] = await Promise.all(['key', 'gate', 'list'].map(name => cache.match(SCOPE + '~' + name)));
      if (!key || !gate || !list) return null;
      try { return room = await Room.openList(await gate.json(), await key.json(), await list.arrayBuffer()); } catch (error) { return null; }
    })().finally(() => { opening = null; });
  }
  return opening;
}

/* ---------- the open files: the last ones stay in memory, because a sound is asked for in many small parts ---------- */
const HOLD = 24e6, held = new Map(), coming = new Map();
let holds = 0;
function hold(name, data) {
  if (data.byteLength > HOLD / 2 || held.has(name)) return;
  held.set(name, data); holds += data.byteLength;
  for (const [old, bytes] of held) { if (holds <= HOLD) break; held.delete(old); holds -= bytes.byteLength; }
}
async function scrambled(name) {
  const at = SCOPE + 'd/' + name;
  let cache = null;
  try { cache = await caches.open(FILE_CACHE); const hit = await cache.match(at); if (hit) return hit.arrayBuffer(); } catch (error) { /* the browser's store is out of order: then from the server */ }
  const answer = await fetch(at);
  const bytes = await answer.arrayBuffer();
  if (!answer.ok) throw new Error('the server answered ' + answer.status);
  return {bytes, keep: () => cache && cache.put(at, new Response(bytes.slice(0))).catch(() => { /* no room on the device: it plays all the same */ })};
}
function opened(entry) {
  const name = entry[0], have = held.get(name);
  if (have) { held.delete(name); held.set(name, have); return Promise.resolve(have); }
  if (!coming.has(name)) {
    coming.set(name, (async () => {
      const got = await scrambled(name), data = await Room.openFile(entry, got.bytes || got);
      if (got.keep) await got.keep();                                           // only what could be opened is kept
      hold(name, data);
      return data;
    })().finally(() => coming.delete(name)));
  }
  return coming.get(name);
}

/* a part of a file, for players of sound and film */
function answerWith(data, type, range) {
  const size = data.byteLength, head = {'Content-Type': type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store'};
  const found = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!found || (found[1] === '' && found[2] === '')) return new Response(data, {headers: Object.assign(head, {'Content-Length': String(size)})});
  const first = found[1] === '' ? Math.max(0, size - Number(found[2])) : Number(found[1]);
  const last = found[1] === '' || found[2] === '' ? size - 1 : Math.min(Number(found[2]), size - 1);
  if (first >= size || first > last) return new Response(null, {status: 416, statusText: 'Range Not Satisfiable', headers: {'Content-Range': 'bytes */' + size}});
  return new Response(data.slice(first, last + 1), {status: 206, statusText: 'Partial Content',
    headers: Object.assign(head, {'Content-Length': String(last - first + 1), 'Content-Range': 'bytes ' + first + '-' + last + '/' + size})});
}

/* a page of its own goes to the door; a frame inside a game gets a plain "no", so the game can say it in its own words */
const refuse = (request, why) => request.mode === 'navigate' && request.destination !== 'iframe' && request.destination !== 'frame'
  ? Response.redirect(DOOR + (why ? '?' + why : ''), 302) : new Response('', {status: why === 'off' ? 503 : 404});
async function gameFile(request, path) {
  const list = await theRoom();
  if (!list) return refuse(request, '');
  const entry = list.files[path === '' || path.endsWith('/') ? path + 'index.html' : path];
  if (!entry) return refuse(request, '');
  try { return answerWith(await opened(entry), list.types[entry[4]], request.headers.get('range')); } catch (error) { return refuse(request, 'off'); }
}
async function shellFile(path) {
  const hit = await (await caches.open(SHELL_CACHE)).match(SCOPE + path);
  return hit || fetch(SCOPE + path);
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(SCOPE)) return;
  let path;
  try { path = decodeURIComponent(new URL(request.url).pathname.slice(HERE.length)); } catch (error) { return; }
  if (path === '') path = 'index.html';
  if (path === 'gate.json' || path === 'sw.js' || path.startsWith('d/')) return;  // the page asks the server itself
  event.respondWith(SHELL.includes(path) ? shellFile(path) : gameFile(request, path));
});

/* the page logged in, logged out, or has a newer list */
self.addEventListener('message', event => {
  if (!event.data || event.data.type !== 'fresh') return;
  event.waitUntil((async () => {
    room = null; held.clear(); holds = 0;
    const list = await theRoom();
    if (event.ports[0]) event.ports[0].postMessage({id: list ? list.id : null});
  })());
});
