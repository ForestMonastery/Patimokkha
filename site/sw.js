/* පාතිමොක්ඛ අධ්‍යයනය — offline හා කොටස් වශයෙන් යාවත්කාලීන කිරීම
   version.json හි සෑම ගොනුවකටම hash එකක් ඇත. යාවත්කාලීන පරීක්ෂාවේදී
   වෙනස් වූ hash ඇති ගොනු පමණක් බාගනී; මුළු යෙදුම නැවත බාගන්නේ නැත. */
const CACHE = 'pm-files', STAGE = 'pm-next', META = 'pm-meta', MKEY = './__version__';
const base = new URL('./', self.location).href;
const abs = f => new URL(f, base).href;

const getVer = async () => { const r = await (await caches.open(META)).match(MKEY); return r ? r.json() : null; };
const setVer = async v => (await caches.open(META)).put(MKEY, new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } }));
const fetchVer = async () => { const r = await fetch(abs('version.json'), { cache: 'no-store' }); if (!r.ok) throw new Error('version'); const v = await r.json(); v.bundled = r.headers.has('x-bundled'); return v; };

// යෙදුමේ ඇති භාෂාවල පරිවර්තන ගොනු පමණක් බාගනී (සිංහල මූලික ගොනු සැමවිටම). උදා: 'en,hi'; null = තවම තෝරා නැත
const LKEY = './__lang__';
const getLangs = async () => { const r = await (await caches.open(META)).match(LKEY); return r ? (await r.text()).split(',') : null; };
const setLangs = async l => (await caches.open(META)).put(LKEY, new Response(l.join(',')));
const FONT_LANG = { 'fonts/noto-sans-jp-ui.woff2': 'ja', 'fonts/noto-sans-cyrillic.woff2': 'ru', 'fonts/noto-sans-devanagari.woff2': 'hi' };
const wanted = (f, langs) => { const m = /^data\/.*-(en|zh|hi|vi|ja|id|ru)\.js$/.exec(f); return m ? langs.includes(m[1]) : !(f in FONT_LANG) || langs.includes(FONT_LANG[f]); };

// එක් ගොනුවක තාවකාලික දෝෂයක් නිසා මුළු යාවත්කාලීනයම නතර නොවන ලෙස තුන් වරක් උත්සාහ කරයි
async function grab(f, h) {
  for (let i = 0; ; i++) {
    try { const r = await fetch(abs(f) + '?h=' + h, { cache: 'no-store' }); if (r.ok) return r; throw new Error(f); }
    catch (e) { if (i === 2) throw e; await new Promise(r => setTimeout(r, 700 * (i + 1))); }
  }
}

// වෙනස් වූ ගොනු පළමුව STAGE හි තබා, සියල්ල ලැබුණු පසු පමණක් CACHE වෙත ගෙන යයි.
// එබැවින් මැදදී නැවතුණොත් පැරණි යෙදුම නොකැඩී පවතී; ඊළඟ වර ඉතිරි ගොනු පමණක් බාගනී.
async function sync(langs, prog) {
  langs = langs || await getLangs() || [];
  const ov = await getVer();
  let nv = await fetchVer();
  // Android යෙදුම (android/) අන්තර්ජාලය නැති විට තමා තුළ ඇති version.json දෙයි (x-bundled). එය අලුත් නොවේ නම්
  // දැනට ඇති අනුවාදයේම සිටියි; එවිට අලුතෙන් ලැබුණු භාෂාවක ගොනු පමණක් එකතු වේ
  const same = nv.bundled && ov && nv.t <= ov.t;
  if (same) nv = ov;
  const cache = await caches.open(CACHE), stage = await caches.open(STAGE);
  const skey = f => abs(f) + '?h=' + nv.files[f], need = [];
  for (const f of Object.keys(nv.files)) {
    if (!wanted(f, langs)) await cache.delete(abs(f));
    else if (!(ov && ov.files[f] === nv.files[f] && await cache.match(abs(f)))) need.push(f);
  }
  if (same && !need.length) throw new Error('offline');
  const keep = new Set(need.map(skey)), have = new Set();
  for (const k of await stage.keys()) keep.has(k.url) ? have.add(k.url) : await stage.delete(k);
  const queue = need.filter(f => !have.has(skey(f)));
  let failed = null, left = queue.length; const total = left;
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let f; !failed && (f = queue.shift());) {
      try { await stage.put(skey(f), await grab(f, nv.files[f])); if (prog) prog(Math.floor((total - --left) / total * 100)); } catch (e) { failed = e; }
    }
  }));
  if (failed) throw failed;
  for (const f of need) await cache.put(abs(f), await stage.match(skey(f)));
  if (ov) for (const f of Object.keys(ov.files)) if (!(f in nv.files)) await cache.delete(abs(f));
  await setVer(nv);
  await caches.delete(STAGE);
  return { changed: need, first: !ov, v: nv };
}
// අලුත් හා පැරණි service worker දෙක එකවර බා නොගන්නා ලෙස අගුලක් යොදයි
const locked = fn => self.navigator.locks ? self.navigator.locks.request('pm-sync', fn) : fn();
const tell = async m => (await self.clients.matchAll({ includeUncontrolled: true })).forEach(c => c.postMessage(m));
const update = (langs, prog) => locked(() => sync(langs, prog)).then(async r => {
  if (r.changed.length && !r.first) await tell({ type: 'updated', files: r.changed, v: r.v.v });
  return r;
});

// sw.js ම වෙනස් වූ විට යාවත්කාලීනය සිදු වන්නේ install අවස්ථාවේ ය. විවෘත පිටුවලට දන්වන්නේ activate වූ
// පසුව ය; එවිට නැවුම් වන පිටුව මේ service worker හරහා (අලුත් ?h= ලිපින සමඟ) ලැබේ.
// ?h= රහිත පැරණි service worker එකකින් මාරු වන විට පමණක්, ගොනු වෙනස් නොවූවත් දන්වයි (විවෘත පිටුව පැරණි එක විය හැක).
const SKEY = './__stamped__';
const isOld = async () => self.registration.active && !await (await caches.open(META)).match(SKEY);
let news = null;
const fresh = new Set();  // මේ service worker හරහා ලැබුණු හෝ දැනටමත් දැන්වූ පිටු
const newsMsg = () => ({ type: 'updated', files: news.changed.length ? news.changed : ['sw.js'], v: news.v.v });
self.addEventListener('install', e => e.waitUntil(locked(() => sync()).then(async r => { if (!r.first && (r.changed.length || await isOld())) news = r; })
  .catch(() => {}).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim().then(async () => (await caches.open(META)).put(SKEY, new Response('1'))).then(() => news && tell(newsMsg()))));

let busy = Promise.resolve();
self.addEventListener('message', e => {
  const d = e.data || {}, src = e.source;
  // පැරණි service worker එක මාරු වෙද්දී විවෘත වූ පිටුවකට activate දැනුම්දීම මග හැරිය හැක
  if (news && d.type === 'status' && !fresh.has(src.id)) { fresh.add(src.id); src.postMessage(newsMsg()); }
  if (d.type === 'status') e.waitUntil(getVer().then(v => v && src.postMessage({ type: 'status', v: v.v, t: v.t })));
  // waitUntil නැතිනම් browser එක තත්පර ~30කින් service worker එක නවත්වා බාගැනීම අතහැර දමයි
  if (d.type === 'check' && d.add) e.waitUntil(busy = busy.then(async () => {
    // නව භාෂාව: සියල්ල ලැබුණු පසු පමණක් ලැයිස්තුවට එකතු වේ
    const langs = [...new Set([...(await getLangs() || []), ...d.langs, d.add])];
    try { await locked(() => sync(langs, p => src.postMessage({ type: 'langp', l: d.add, p }))); } catch (x) { if (x.message !== 'offline') throw x; }
    await setLangs(langs); src.postMessage({ type: 'lang', l: d.add, ok: true });
  }).catch(() => src.postMessage({ type: 'lang', l: d.add, ok: false })));
  // d.lang: මේ වෙනසට පෙර විවෘත කළ පිටු
  else if (d.type === 'check') e.waitUntil(busy = busy.then(async () => {
    const l = d.langs || d.lang && [d.lang]; if (l) await setLangs([...new Set([...(await getLangs() || []), ...l])]);
  }).then(() => update()).then(async r => {
    if (!r.changed.length || r.first) src.postMessage({ type: 'uptodate', manual: d.manual });
    await tell({ type: 'status', v: r.v.v, t: r.v.t });
  }).catch(() => src.postMessage({ type: 'offline', manual: d.manual })));
});

// පිටුව නැවුම් කළත් browser එක පැරණි app.js ආදිය තම මතකයෙන් නැවත ගනී (GitHub Pages: max-age=600).
// එය වැළැක්වීමට offline ගොනුවල ලිපිනයට hash එක එකතු කරයි; ගොනුව වෙනස් වූ විට ලිපිනය ද වෙනස් වේ.
// යෙදුමේ නැති භාෂාවල ගොනු ඉල්ලීම ද ඉවත් කරයි (වේගයට)
async function stamped(res) {
  const v = await getVer(), langs = await getLangs();
  if (!v) return res;
  const html = (await res.text()).replace(/(<(?:script|link)[^>]*? (?:src|href)=")([^"?:]+\.(?:js|css))"(><\/script>)?/g, (m, a, f, z = '') =>
    !v.files[f] ? m : wanted(f, langs || []) ? `${a}${f}?h=${v.files[f]}"${z}` : langs && z ? '' : m);
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(base)) return;
  const url = new URL(req.url);
  if (/\/(version\.json|sw\.js|[^/]*\.zip|[^/]*\.mp3|share\/[^/]*)$/.test(url.pathname)) return;
  if (req.mode === 'navigate' && e.resultingClientId) fresh.add(e.resultingClientId);
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = req.mode === 'navigate' ? abs('index.html') : url.origin + url.pathname;
    const hit = await cache.match(key);
    if (hit) return req.mode === 'navigate' ? stamped(hit) : hit;
    try { return await fetch(req); } catch { return (await cache.match(abs('index.html'))) || Response.error(); }
  })());
});
