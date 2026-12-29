/* පාතිමොක්ඛ අධ්‍යයනය — offline හා කොටස් වශයෙන් යාවත්කාලීන කිරීම
   version.json හි සෑම ගොනුවකටම hash එකක් ඇත. යාවත්කාලීන පරීක්ෂාවේදී
   වෙනස් වූ hash ඇති ගොනු පමණක් බාගනී; මුළු යෙදුම නැවත බාගන්නේ නැත. */
const CACHE = 'pm-files', META = 'pm-meta', MKEY = './__version__';
const base = new URL('./', self.location).href;
const abs = f => new URL(f, base).href;

const getVer = async () => { const r = await (await caches.open(META)).match(MKEY); return r ? r.json() : null; };
const setVer = async v => (await caches.open(META)).put(MKEY, new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } }));
const fetchVer = async () => { const r = await fetch(abs('version.json'), { cache: 'no-store' }); if (!r.ok) throw new Error('version'); return r.json(); };

// තෝරාගත් භාෂාවේ පරිවර්තන ගොනු පමණක් බාගනී (සිංහල මූලික ගොනු සැමවිටම)
const LKEY = './__lang__';
const getLang = async () => { const r = await (await caches.open(META)).match(LKEY); return r ? r.text() : 'si'; };
const setLang = async l => (await caches.open(META)).put(LKEY, new Response(l));
const FONT_LANG = { 'fonts/noto-sans-jp-ui.woff2': 'ja', 'fonts/noto-sans-cyrillic.woff2': 'ru', 'fonts/noto-sans-devanagari.woff2': 'hi' };
const wanted = (f, lang) => { const m = /^data\/.*-(en|zh|hi|vi|ja|id|ru)\.js$/.exec(f); return m ? m[1] === lang : !(f in FONT_LANG) || FONT_LANG[f] === lang; };

async function sync(full) {
  const lang = await getLang();
  const nv = await fetchVer(), ov = full ? null : await getVer();
  const cache = await caches.open(CACHE);
  const changed = [];
  for (const [f, h] of Object.entries(nv.files)) {
    if (!wanted(f, lang)) { await cache.delete(abs(f)); continue; }
    const have = ov && ov.files[f] === h && await cache.match(abs(f));
    if (have) continue;
    const r = await fetch(abs(f) + '?h=' + h, { cache: 'no-store' });
    if (!r.ok) throw new Error(f);
    await cache.put(abs(f), r);
    changed.push(f);
  }
  if (ov) for (const f of Object.keys(ov.files)) if (!(f in nv.files)) await cache.delete(abs(f));
  await setVer(nv);
  return { changed, first: !ov, v: nv };
}

self.addEventListener('install', e => e.waitUntil(sync(false).catch(() => {}).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

const tell = async m => (await self.clients.matchAll()).forEach(c => c.postMessage(m));
let busy = null;
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'status') getVer().then(v => v && e.source.postMessage({ type: 'status', v: v.v, t: v.t }));
  if (d.type === 'check' && !busy) busy = (d.lang ? setLang(d.lang) : Promise.resolve()).then(() => sync(false)).then(async r => {
    if (r.changed.length && !r.first) await tell({ type: 'updated', files: r.changed, v: r.v.v });
    else e.source.postMessage({ type: 'uptodate', manual: d.manual });
    await tell({ type: 'status', v: r.v.v, t: r.v.t });
  }).catch(() => e.source.postMessage({ type: 'offline', manual: d.manual })).finally(() => busy = null);
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(base)) return;
  const url = new URL(req.url);
  if (/\/(version\.json|sw\.js|[^/]*\.zip|[^/]*\.mp3)$/.test(url.pathname)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = req.mode === 'navigate' ? abs('index.html') : url.origin + url.pathname;
    const hit = await cache.match(key);
    if (hit) return hit;
    try { return await fetch(req); } catch { return (await cache.match(abs('index.html'))) || Response.error(); }
  })());
});
