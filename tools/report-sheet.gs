/** @OnlyCurrentDoc
 * පාතිමොක්ඛ අධ්‍යයනය: කියවන අයගේ වැරදි වාර්තා මේ Google Sheet එකට එකතු කරයි.
 * යෙදුම (site/report.js) අන්තර්ජාලයෙන් එවන වාර්තා doPost වෙත ලැබේ. Pen drive එකෙන් ලැබෙන ගොනු Sheet එකේ
 * "වැරදි වාර්තා" මෙනුවෙන් එක් කරයි. එක ම වාර්තාව දෙවරක් ආවත්, මකා දැමූ එකක් නැවත ආවත් එක් නොවේ (_ids පත්‍රය).
 */
const APP = 'https://forestmonastery.github.io/Patimokkha/';
const SHEET = 'වාර්තා', IDS = '_ids';
const HEAD = ['දිනය', 'පිටුව', 'කොටස', 'වැරදි පෙළ', 'වැරැද්ද / නිවැරදි කිරීම', 'නම', 'භාෂාව', 'තීරණය'];
const LANGS = { si: 'සිංහල', en: 'English', zh: '中文', hi: 'हिन्दी', vi: 'Tiếng Việt', ja: '日本語', id: 'Indonesia', ru: 'Русский' };
const MAX_ROWS = 5000, PER_HOUR = 400;

/** මුලින් එක් වරක් Run කරන්න. */
function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone('Asia/Colombo');
  sheet_(ss); ids_(ss);
  onOpen();
}

function sheet_(ss) {
  let s = ss.getSheetByName(SHEET);
  if (s) return s;
  s = ss.insertSheet(SHEET, 0);
  s.getRange(1, 1, s.getMaxRows(), HEAD.length).setNumberFormat('@').setVerticalAlignment('top').setWrap(true);
  s.getRange('A2:A').setNumberFormat('yyyy-mm-dd hh:mm');
  s.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#7a320a').setFontColor('#ffffff');
  s.setFrozenRows(1);
  [130, 220, 220, 340, 340, 120, 90, 110].forEach((w, i) => s.setColumnWidth(i + 1, w));
  s.getRange('H2:H').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['හරි', 'හැදුවා'], true).setAllowInvalid(true).build());
  return s;
}

function ids_(ss) {
  let s = ss.getSheetByName(IDS);
  if (!s) { s = ss.insertSheet(IDS, ss.getNumSheets()); s.getRange('A:A').setNumberFormat('@'); s.hideSheet(); }
  return s;
}

// '=' ආදියෙන් පටන් ගන්නා පෙළක් සූත්‍රයක් ලෙස ක්‍රියා නොකරන්නට
const text_ = (v, n) => { const s = String(v == null ? '' : v).slice(0, n).trim(); return /^[=+\-@']/.test(s) ? "'" + s : s; };

/** ලැබුණු (හෝ කලින් ම තිබූ) වාර්තාවල id ආපසු දෙයි. */
function add_(list) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActive(), s = sheet_(ss), k = ids_(ss);
    const seen = new Set(k.getLastRow() ? k.getRange(1, 1, k.getLastRow(), 1).getValues().map(r => String(r[0])) : []);
    const done = [], rows = [], links = [], fresh = [];
    for (const r of list) {
      if (!r || typeof r !== 'object' || !/^[\w-]{8,60}$/.test(r.id)) continue;
      done.push(r.id);
      if (seen.has(r.id) || !String(r.note || '').trim()) continue;
      seen.add(r.id); fresh.push([r.id]);
      const at = new Date(r.at), page = /^[a-z0-9-]{1,60}$/.test(r.page) ? r.page : '', anchor = /^[a-z0-9-]{1,60}$/.test(r.anchor) ? r.anchor : '';
      rows.push([isNaN(at) ? new Date() : at, text_(r.title, 200), text_(r.sec, 300), text_(r.quote, 800), text_(r.note, 3000), text_(r.name, 100), LANGS[r.lang] || '', '']);
      links.push(page && APP + '#' + page + (anchor ? '~' + anchor : ''));
    }
    if (rows.length) {
      if (s.getLastRow() + rows.length > MAX_ROWS) throw new Error('full');
      const at = s.getLastRow() + 1;
      s.getRange(at, 1, rows.length, HEAD.length).setValues(rows);
      rows.forEach((r, i) => { if (links[i] && r[1]) s.getRange(at + i, 2).setRichTextValue(SpreadsheetApp.newRichTextValue().setText(r[1]).setLinkUrl(links[i]).build()); });
      k.getRange(k.getLastRow() + 1, 1, fresh.length, 1).setValues(fresh);
      SpreadsheetApp.flush();
    }
    return { ok: true, ids: done, added: rows.length };
  } finally { lock.releaseLock(); }
}

function doPost(e) {
  let out;
  try {
    const body = e && e.postData && e.postData.contents || '';
    if (body.length > 300000) throw new Error('size');
    const list = JSON.parse(body).reports;
    if (!Array.isArray(list) || list.length > 50) throw new Error('list');
    const c = CacheService.getScriptCache(), key = 'n' + Math.floor(Date.now() / 3600000), n = Number(c.get(key) || 0) + list.length;
    if (n > PER_HOUR) throw new Error('busy');
    c.put(key, String(n), 3700);
    out = add_(list);
  } catch (x) { out = { ok: false }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() { return ContentService.createTextOutput('OK'); }

function onOpen() {
  SpreadsheetApp.getUi().createMenu('වැරදි වාර්තා').addItem('Pen drive ගොනුවක් එක් කරන්න', 'openImport').addToUi();
}

function importReports(json) {
  const list = JSON.parse(json);
  if (!Array.isArray(list)) throw new Error('list');
  return add_(list).added;
}

function openImport() {
  const html = `<style>body{font:15px/1.6 sans-serif}input{margin:10px 0}</style>
<p>යෙදුමෙන් සුරැකි ගොනුව (patimokkha-waradi-….html) තෝරන්න. ගොනු කිහිපයක් එකවර තේරිය හැක.</p>
<input type="file" id="f" multiple accept=".html,.htm,.txt"><p id="m"></p>
<script>
f.onchange = async () => {
  const all = []; let bad = 0;
  for (const x of f.files) try {
    const b = (await x.text()).match(/PMREPORTS:([A-Za-z0-9+/=\\s]+):END/)[1].replace(/\\s/g, '');
    all.push(...JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b), c => c.charCodeAt(0)))));
  } catch (e) { bad++; }
  const note = bad ? ' කියවිය නොහැකි ගොනු: ' + bad + '.' : '';
  if (!all.length) { m.textContent = 'වාර්තා හමු නොවුණා.' + note; return; }
  m.textContent = 'එක් කරමින්…';
  google.script.run.withSuccessHandler(n => m.textContent = 'අලුත් වාර්තා ' + n + ' ක් එක් කළා. කලින් තිබූ ඒවා: ' + (all.length - n) + '.' + note)
    .withFailureHandler(e => m.textContent = 'එක් කළ නොහැකි විය: ' + e.message).importReports(JSON.stringify(all));
};
</script>`;
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(html).setWidth(440).setHeight(240), 'Pen drive ගොනුවක් එක් කරන්න');
}
