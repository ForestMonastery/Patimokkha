// Drives the Android app on an emulator: node android/test.js <debuggable-en.apk> <release.apk> <output folder>
// The first file holds English besides Sinhala, and downloads packs from localhost:8765 (tcp reversed to this machine).
// The phone is offline from before the first start until the last step.
const { execSync } = require('child_process'), fs = require('fs'), crypto = require('crypto');
const [debug, release, out] = process.argv.slice(2), PKG = 'io.github.forestmonastery.patimokkha';
const sh = c => execSync(c, { encoding: 'utf8', maxBuffer: 1e9 }), adb = c => sh(`adb shell "${c}"`).trim();
const wait = ms => new Promise(r => setTimeout(r, ms)), shot = n => sh(`adb exec-out screencap -p > ${out}/${n}.png`);
let bad = 0;
const log = (n, ok, x) => { if (!ok) bad++; const l = `${ok ? 'ok  ' : 'FAIL'} ${n}: ${typeof x === 'string' ? x : JSON.stringify(x)}`.replace(/\n/g, ' '); console.log(l); fs.appendFileSync(`${out}/log.txt`, l + '\n'); };
const front = () => (adb('dumpsys activity activities').match(/(?:topResumedActivity|mResumedActivity)[^\n]*/) || [''])[0];
const online = on => { adb(`settings put global airplane_mode_on ${on ? 0 : 1}`); try { adb(`cmd connectivity airplane-mode ${on ? 'disable' : 'enable'}`); } catch {} adb(`svc wifi ${on ? 'enable' : 'disable'}`); adb(`svc data ${on ? 'enable' : 'disable'}`); };
const net = () => adb('dumpsys connectivity').match(/Active default network: (\S+)/)?.[1];
const own = JSON.parse(sh(`unzip -p ${debug} assets/site/version.json`)).v;
const loaded = async js => { for (let i = 0; i < 40; i++) { if (await js(`return document.readyState === 'complete' && !!document.querySelector('.hm-hero')`)) return js(`return Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)`); await wait(1000); } return 'never'; };
async function page() {
  for (let i = 0; i < 40; i++) {
    try {
      const pid = adb(`pidof ${PKG}`);
      sh(`adb forward tcp:9333 localabstract:webview_devtools_remote_${pid}`);
      const t = (await (await fetch('http://localhost:9333/json')).json()).find(x => x.type === 'page');
      const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
      let id = 0; const p = {};
      ws.onmessage = e => { const m = JSON.parse(e.data); p[m.id]?.(m); };
      return x => new Promise(r => { p[++id] = m => r(m.result?.exceptionDetails ? 'ERR ' + JSON.stringify(m.result.exceptionDetails).slice(0, 500) : m.result?.result?.value); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: `(async()=>{${x}})()`, awaitPromise: true, returnByValue: true, userGesture: true } })); });
    } catch { await wait(1000); }
  }
  throw new Error('no page');
}
(async () => {
  online(false); await wait(3000);
  log('phone is offline', net() === 'none', `default network: ${net()}`);
  sh(`adb install -r ${debug}`); adb(`am start -W -n ${PKG}/.MainActivity`);
  let js = await page(); const ms = await loaded(js); log('first start, loaded in ms', ms > 0, ms); shot('1-first');
  await js(`document.querySelector('[data-lp=en]')?.click()`); await wait(12000);
  js = await page();
  const home = await js(`return { langs: PMApp.langs(), tags: document.scripts.length, ua: navigator.userAgent.match(/Chrome\\/\\d+/)[0], net: navigator.onLine, t: document.querySelector('h1').innerText, home: !!document.querySelector('.hm-hero'), sw: !!navigator.serviceWorker.controller, files: (await (await caches.open('pm-files')).keys()).length, st: document.getElementById('updStatus').textContent, font: document.fonts.check('16px "Noto Sans Sinhala"') }`);
  log('home, first start offline', home.home && home.sw && home.files > 300 && home.st.includes(own) && !home.net && home.langs === 'en' && home.tags < 700, home); shot('2-home');
  await js(`location.hash = '#parajika1'`); await wait(2500); shot('3-rule');
  log('rule page', (await js(`return document.getElementById('main').innerText.length`)) > 3000, await js(`return document.getElementById('main').innerText.slice(0,120)`));
  const saj = await js(`return window.SAJ.sections[1].id`);
  await js(`location.hash = '#${saj}'`); await wait(4000);
  const a = await js(`const A = document.getElementById('sajA'); document.getElementById('sajPlay').click(); await new Promise(r => setTimeout(r, 3000)); const t1 = A.currentTime; A.currentTime = 30; await new Promise(r => setTimeout(r, 1500)); const x = { asked: !!document.getElementById('sajModal'), t1, t2: A.currentTime, d: A.duration, save: document.getElementById('sajSave').textContent, err: !document.getElementById('sajErr').hidden }; A.pause(); return x`);
  log('recitation plays and seeks', !a.asked && !a.err && a.t1 > 0.5 && a.t2 > 30, a); shot('4-audio');
  await js(`document.getElementById('shareBtn').click()`); await wait(4000);
  log('Share opens the phone menu', /chooser|resolver/i.test(front()), front()); shot('5-menu');
  adb('input keyevent BACK'); await wait(1500); shot('5-share');
  await js(`document.getElementById('shBt').click()`); await wait(6000);
  let f = front(); shot('6-bluetooth'); log('Bluetooth button opens', /bluetooth|settings/i.test(f), f);
  const pull = d => { sh(`adb exec-out run-as ${PKG} sh -c 'cat cache/share/*.zip' > ${out}/../s.zip; rm -rf ${out}/../${d}; unzip -q ${out}/../s.zip -d ${out}/../${d}`); return `${out}/../${d}/Patimokkha.apk`; };
  const signed = f => { try { return sh(`apksigner verify --verbose ${f}`).includes('v2 scheme (APK Signature Scheme v2): true'); } catch (e) { return false; } };
  const f1 = pull('z1'); log('sent file is signed', signed(f1), String(fs.statSync(f1).size));
  adb('input keyevent KEYCODE_HOME'); await wait(1000); adb(`am start -n ${PKG}/.MainActivity`); await wait(2000);
  js = await page(); await js(`document.getElementById('shQs').click()`); await wait(4000);
  f = front(); shot('7-send'); log('Quick Share button opens chooser', /chooser|resolver/i.test(f), f);
  adb('input keyevent BACK'); await wait(1500);
  // an error report without internet stays on the phone and can be kept as a file or sent
  await js(`document.getElementById('shClose').click(); location.hash = '#parajika-1'`); await wait(2500);
  await js(`document.getElementById('repBtn').click(); document.querySelector('#main .canon p, #main .canon li').click(); const n = document.getElementById('repNote'); n.value = 'test ක'; document.getElementById('repSend').click()`); await wait(2500);
  const rep = await js(`return JSON.parse(localStorage['pm-reports'] || '[]')`);
  log('report kept offline', rep?.length === 1 && rep[0].page === 'parajika-1' && !!rep[0].quote, rep); shot('7-report');
  await js(`document.getElementById('repShare').click()`); await wait(3000);
  f = front(); log('report file: send opens the phone menu', /chooser|resolver/i.test(f), f); adb('input keyevent BACK'); await wait(1500);
  const kept = sh(`adb shell "run-as ${PKG} sh -c 'cat cache/reports/*.html'"`); log('report file is complete', /PMREPORTS:[A-Za-z0-9+/=]+:END/.test(kept) && kept.includes('test ක'), String(kept.length));
  await js(`document.getElementById('repSave').click()`); await wait(4000);
  f = front(); log('report file: save asks where', /documentsui/i.test(f), f); shot('7-save'); adb('input keyevent BACK'); await wait(1500);
  adb(`am force-stop ${PKG}`); adb(`am start -W -n ${PKG}/.MainActivity`); js = await page();
  const LOOK = `return { lang: document.documentElement.lang, hash: location.hash, state: document.readyState, home: !!document.querySelector('.hm-hero'), st: document.getElementById('updStatus')?.textContent, ms: Math.round(performance.now()), load: Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd), res: performance.getEntriesByType('resource').length, chosen: localStorage['pm-lang-chosen'], ctl: !!navigator.serviceWorker.controller }`;
  let x; for (let i = 0; i < 12; i++) { await wait(3000); x = await js(LOOK); if (x?.home && x.st) break; }
  log('second start offline', x?.home && x.lang === 'en' && !!x.st, x);
  // another language: without the pack server it says so; with it, Hindi arrives and English stays
  const pick = l => js(`document.querySelector('#langSeg [data-lang=${l}]').click(); document.getElementById('lmY').click(); await new Promise(r => setTimeout(r, 4000)); return document.getElementById('lmP')?.textContent || 'closed'`);
  const no = await pick('hi'); await js(`document.getElementById('lmN').click()`);
  log('language download offline says it failed', /failed/.test(no), no);
  sh('adb reverse tcp:8765 tcp:8765'); await pick('hi'); await wait(8000); js = await page(); await loaded(js);
  const LANGS = `return { lang: document.documentElement.lang, langs: PMApp.langs(), kept: localStorage['pm-langs'], h1: document.querySelector('h1').innerText, rule: !!window.P1_HI }`;
  x = await js(LANGS); log('Hindi added', x.lang === 'hi' && x.langs === 'en,hi' && x.rule, x); shot('7-hindi');
  sh('adb reverse --remove-all');
  await js(`document.getElementById('shareBtn').click()`); await wait(3000); adb('input keyevent BACK'); await wait(1000); await js(`document.getElementById('shBt').click()`); await wait(6000);
  const f2 = pull('z2'); log('sent file with two languages is signed', signed(f2), `${fs.statSync(f2).size - fs.statSync(f1).size} bytes more`);
  // the other phone: nothing of this app on it, no internet, only the file received
  sh(`adb uninstall ${PKG}`); sh(`adb install ${f2}`); adb(`am start -W -n ${PKG}/.MainActivity`); js = await page(); await loaded(js);
  x = await js(`return { net: navigator.onLine, langs: PMApp.langs(), dl: [...document.querySelectorAll('.langpop .dl')].map(b => b.dataset.lp).join() }`);
  log('received file installed offline', x.langs === 'en,hi' && !x.net, x); shot('8-received');
  await js(`document.querySelector('[data-lp=hi]').click()`); await wait(14000); js = await page(); await loaded(js); x = await js(LANGS);
  await js(`document.querySelector('#langSeg [data-lang=en]').click()`); await wait(8000); js = await page(); await loaded(js); const y = await js(LANGS);
  log('received languages work offline', x.lang === 'hi' && x.rule && y.lang === 'en', [x, y]);
  await js(`document.getElementById('shareBtn').click()`); await wait(3000); adb('input keyevent BACK'); await wait(1000); await js(`document.getElementById('shBt').click()`); await wait(6000);
  log('and can be sent on', sh(`cmp ${pull('z3')} ${f2} && echo same`).trim() === 'same', 'same file');
  // the released file: installs and opens offline
  sh(`adb uninstall ${PKG}`); sh(`adb install ${release}`); adb(`am start -W -n ${PKG}/.MainActivity`); await wait(9000); shot('8-release');
  log('release file opens', front().includes(PKG), adb(`dumpsys package ${PKG} | grep versionName`));
  // online again: takes changed files from the live site (which may be older than this build)
  sh(`adb uninstall ${PKG}`); sh(`adb install ${debug}`); online(true);
  for (let i = 0; i < 30 && net() === 'none'; i++) await wait(2000);
  await wait(5000);
  const live = await (await fetch('https://forestmonastery.github.io/Patimokkha/version.json')).json();
  adb(`am start -W -n ${PKG}/.MainActivity`); js = await page(); await loaded(js); await js(`document.querySelector('[data-lp=en]')?.click()`); await wait(20000); js = await page();
  const got = await js(`return document.getElementById('updStatus').textContent + ' | ' + (await (await (await caches.open('pm-meta')).match('./__version__'))?.text())?.slice(0, 30)`);
  log('online: follows the live site', String(got).includes(live.v), `live ${live.v}, app ${got}`); shot('9-online');
  fs.writeFileSync(`${out}/logcat.txt`, sh(`adb logcat -d | grep -i 'patimokkha\\|AndroidRuntime' | tail -300 || true`));
  process.exit(bad ? 1 : 0);
})().catch(e => { log('stopped', false, String(e.stack || e).slice(0, 800)); try { shot('error'); } catch {} process.exit(1); });
