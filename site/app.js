{
// ───────── සංචාලන ව්‍යුහය ─────────
const NAV = [
  { grp: 'හැඳින්වීම', items: [
    { id: 'bahira-nidana', t: 'බාහිර නිදානය' },
  ]},
  { grp: 'භික්ඛු පාතිමොක්ඛය', items: [
    { id: 'nidana-uddesa', t: 'නිදාන උද්දේසය' },
    { id: 'parajika-uddesa', t: 'පාරාජික උද්දේසය', kids: [
      { id: 'parajika-1', t: '1. මෙථුනධම්ම සික්ඛාපදය', pl: 'යො පන භික්ඛු … මෙථුනං ධම්මං පටිසෙවෙය්‍ය …' },
      { id: 'parajika-2', t: '2. අදින්නාදාන සික්ඛාපදය', pl: 'යො පන භික්ඛු ගාමා වා අරඤ්ඤා වා අදින්නං ථෙය්‍යසඞ්ඛාතං ආදියෙය්‍ය …' },
      { id: 'parajika-3', t: '3. මනුස්සවිග්ගහ සික්ඛාපදය', pl: 'යො පන භික්ඛු සඤ්චිච්ච මනුස්සවිග්ගහං ජීවිතා වොරොපෙය්‍ය …' },
      { id: 'parajika-4', t: '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය', pl: 'යො පන භික්ඛු අනභිජානං උත්තරිමනුස්සධම්මං අත්තුපනායිකං … සමුදාචරෙය්‍ය …' },
    ]},
    { id: 'sanghadisesa-uddesa', t: 'සංඝාදිසේස උද්දේසය', soon: true },
  ]},
];
const TABS = [['story', 'කථා වස්තුව'], ['kv', 'කඞ්ඛාවිතරණී'], ['s17', 'සප්තදසාකාරය']];
const TOC = n => [
  [`p${n}-story`, 'කථා වස්තුව'],
  [`p${n}-pada`, 'පද භාජනීය'],
  [`p${n}-vinita`, 'විනීතවත්ථු'],
  [`p${n}-kv`, 'කඞ්ඛාවිතරණී වර්ණනාව'],
  [`p${n}-s17`, 'සප්තදසාකාරය'],
];
const PAGE_DATA = { 'parajika-1': () => [window.P1, window.KV_P1], 'parajika-2': () => [window.P2, window.KV_P2], 'parajika-3': () => [window.P3, window.KV_P3], 'parajika-4': () => [window.P4, window.KV_P4] };
const tocFor = id => PAGE_DATA[id] ? TOC(id.slice(-1)) : id === 'bahira-nidana' && window.BN ? window.BN.tabs.map((t, i) => [`bn-${t.k}`, `${i + 1}. ${((lang === 'zh' ? window.BN_ZH : lang === 'hi' ? window.BN_HI : lang === 'ja' ? window.BN_JA : lang === 'id' ? window.BN_ID : lang === 'ru' ? window.BN_RU : lang !== 'si' && window.BN_EN) || { tabs: [] }).tabs[i]?.t || t.t}`])
  : id === 'nidana-uddesa' && window.NID ? [['nid-text', lang === 'zh' && window.NID_ZH ? '1. 序分原文（Nidāna）' : lang === 'hi' && window.NID_HI ? '1. निदान पाठ' : lang === 'ja' && window.NID_JA ? '1. 因縁誦原文（Nidāna）' : lang === 'id' && window.NID_ID ? '1. Teks Nidāna' : lang === 'ru' && window.NID_RU ? '1. Текст Nidāna' : lang !== 'si' && window.NID_EN ? '1. The Nidāna text' : '1. නිදාන පාඨය'], ...window.NID.kvGroups.map((g, i) => [`nid-kv-${i + 1}`, `2.${i + 1} ${((lang === 'zh' && window.NID_ZH) || (lang === 'hi' && window.NID_HI) || (lang === 'ja' && window.NID_JA) || (lang === 'id' && window.NID_ID) || (lang === 'ru' && window.NID_RU) || (lang !== 'si' && window.NID_EN) || { kvGroups: [] }).kvGroups[i]?.h || g.h}`])] : null;

// ───────── සලකුණු → HTML ─────────
let tr = s => s, trPage = h => h;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// ── පරිවර්තනය තුළ පාළි පද හඳුනාගැනීම (පාළි වර්ණයෙන් පෙන්වීමට) ──
let PW = null; const PWC = new Map();
const paliWords = () => {
  if (PW) return PW;
  const W = new Set(), add = t => String(t).replace(/\*\*|\[\[|\]\]/g, '').split(/[\s,.;:?!‘’“”"'()\[\]…–—\-=]+/).forEach(w => w && W.add(w.replace(/ේ/g, 'ෙ').replace(/ෝ/g, 'ො')));
  const walk = o => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') for (const k in o) { const v = o[k]; if (typeof v === 'string') { if (k === 'p' || k === 'pt' || /Pali$/.test(k)) add(v); } else walk(v); } };
  ['BN', 'NID', 'P1', 'P2', 'P3', 'P4'].forEach(k => window[k] && walk(window[k]));
  ['KV_N', 'KV_P1', 'KV_P2', 'KV_P3', 'KV_P4'].forEach(k => (window[k] || []).forEach(x => add(x.t || '')));
  ['ජෙට්ඨමූල', 'කත්තික', 'ආසාළ්හ', 'ආභතං'].forEach(w => W.add(w));
  return PW = { W, L: [...W] };
};
const inPW = w => {
  w = w.replace(/ේ/g, 'ෙ').replace(/ෝ/g, 'ො'); if (PWC.has(w)) return PWC.get(w);
  const { W, L } = paliWords(); let r = W.has(w) || W.has(w.replace(/ි$/, 'ී'));
  if (!r) { const st = w.replace(/ං$/, 'න්'); r = w.length >= 4 && !/\d/.test(w) && !/ය$/.test(w) && L.some(p => p.startsWith(st)); }
  PWC.set(w, r); return r;
};
const isPali = seg => { const ws = seg.replace(/<[^>]+>|&#39;|&quot;/g, ' ').split(/[\s,.;:?!‘’“”"'…–—]+/).filter(Boolean); return ws.length > 0 && ws.some(w => w.length >= 3) && ws.every(w => w === '…' || w === 'පෙ' || inPW(w)); };
// වරහන් හෝ උද්ධෘත තුළ ඇති (තද නොකළ) පාළි පදද තද කරයි
const markPali = h => h.split(/(\*\*.+?\*\*|\{\{.+?\}\}|\[\[.+?\]\])/).map(t => /^(\*\*|\{\{|\[\[)/.test(t) ? t : t
  .replace(/\(([^()*\n]+?)\)/g, (m, x) => isPali(x) ? `(**${x}**)` : m)
  .replace(/([“‘])([^“”‘’*\n]+?)([”’])/g, (m, a, x, b) => isPali(x) ? `${a}**${x}**${b}` : m)).join('');
// English mode: Roman Pāḷi words (built from the same Pāḷi data) so bold Pāḷi terms get the Pāḷi colour
// English mode: decide whether a bold segment is Pāḷi, so it gets the same Pāḷi colour as in Sinhala mode.
// A word counts as Pāḷi if it is in the (romanised) Pāḷi data, has IAST marks, or never appears as an ordinary English word.
let RPW = null, ENW = null, DPW = null;
const DIAC = /[āīūṃṅñṭḍṇḷ]/i;
const enWords = t => t.toLowerCase().split(/[^a-zāīūṃṅñṭḍṇḷ’']+/).filter(Boolean).map(w => w.replace(/[’']s?$/, ''));
const isPaliEn = seg => {
  if (!RPW) {
    RPW = new Set(); paliWords().W.forEach(w => RPW.add(roman(w).toLowerCase()));
    ENW = new Set(); Object.keys(window).filter(k => /_EN$/.test(k)).forEach(k => enWords(JSON.stringify(window[k]).replace(/\*\*.+?\*\*/g, ' ')).forEach(w => !DIAC.test(w) && !RPW.has(w) && ENW.add(w)));
  }
  if (/[\u3000-\u9fff\uff00-\uffef\u0900-\u097f\u0400-\u04ff]/.test(seg)) return false; // Chinese, Hindi, or Cyrillic text inside the bold part
  const ws = enWords(seg.replace(/<[^>]+>|&#39;|&quot;/g, ' '));
  return ws.length > 0 && ws.every(w => RPW.has(w) || DIAC.test(w) || !ENW.has(w));
};
const isPaliHi = seg => {
  if (!DPW) {
    DPW = new Set();
    paliWords().W.forEach(w => DPW.add(deva(w)));
  }
  const ws = seg.replace(/<[^>]+>|&#39;|&quot;/g, ' ').split(/[\s,.;:?!‘’“”"'()\[\]…–—\-=।॥]+/).filter(Boolean);
  return ws.length > 0 && ws.some(w => w.length >= 2) && ws.every(w => w === '…' || w === 'पे' || DPW.has(w) || DPW.has(w.replace(/ं$/, 'न्')));
};
const inline = s => markPali(esc(s))
  .replace(/\{\{([res])\|(.+?)\}\}/g, (m, k, x) => `<mark class="${k}">${x}</mark>`)
  .replace(/\{\{(par|thu|duk|ana)\|(.+?)\}\}/g, (m, k, x) => `<mark class="k-${k}">${x}</mark>`)
  .replace(/\{\{c\|(.+?)\}\}/g, '<mark class="cl" title="මූල පාළියේ නැති, පැහැදිලි කිරීමට එක් කළ සටහන">$1</mark>')
  .replace(/\[\[(.+?)\]\]/g, '<span class="pl">$1</span>')
  .replace(/\(\*\*([^*]+?)\*\*\)/g, (m, x) => lang === 'hi' && isPaliHi(x) ? `(<strong class="pk">${x}</strong>)` : lang !== 'si' && /[a-zāīūṃṅñṭḍṇḷ]/i.test(x) ? `(<strong class="pk">${x}</strong>)` : m)
  .replace(/\*\*(.+?)\*\*/g, (m, x) => (lang === 'hi' ? isPaliHi(x) : lang !== 'si' ? isPaliEn(x) : isPali(x)) ? `<strong class="pk">${x}</strong>` : `<strong>${lang !== 'si' ? x.replace(/\(([^()<>]+)\)/g, (q, y) => (lang === 'hi' ? isPaliHi(y) : isPaliEn(y)) ? `(<span class="pk">${y}</span>)` : q) : x}</strong>`)
  .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
// Sinhala-script Pāḷi → Roman (IAST). Used for Pāḷi in English mode only.
const SI_C = { 'ක': 'k', 'ඛ': 'kh', 'ග': 'g', 'ඝ': 'gh', 'ඞ': 'ṅ', 'ච': 'c', 'ඡ': 'ch', 'ජ': 'j', 'ඣ': 'jh', 'ඤ': 'ñ', 'ඥ': 'jñ', 'ට': 'ṭ', 'ඨ': 'ṭh', 'ඩ': 'ḍ', 'ඪ': 'ḍh', 'ණ': 'ṇ', 'ත': 't', 'ථ': 'th', 'ද': 'd', 'ධ': 'dh', 'න': 'n', 'ප': 'p', 'ඵ': 'ph', 'බ': 'b', 'භ': 'bh', 'ම': 'm', 'ය': 'y', 'ර': 'r', 'ල': 'l', 'ළ': 'ḷ', 'ව': 'v', 'ස': 's', 'හ': 'h', 'ශ': 'ś', 'ෂ': 'ṣ', 'ෆ': 'f', 'ඟ': 'ṅg', 'ඬ': 'ṇḍ', 'ඳ': 'nd', 'ඹ': 'mb' };
const SI_V = { 'අ': 'a', 'ආ': 'ā', 'ඇ': 'æ', 'ඈ': 'ǣ', 'ඉ': 'i', 'ඊ': 'ī', 'උ': 'u', 'ඌ': 'ū', 'ඍ': 'ṛ', 'එ': 'e', 'ඒ': 'e', 'ඓ': 'ai', 'ඔ': 'o', 'ඕ': 'o', 'ඖ': 'au' };
const SI_S = { 'ා': 'ā', 'ැ': 'æ', 'ෑ': 'ǣ', 'ි': 'i', 'ී': 'ī', 'ු': 'u', 'ූ': 'ū', 'ෘ': 'ṛ', 'ෲ': 'ṝ', 'ෙ': 'e', 'ේ': 'e', 'ෛ': 'ai', 'ො': 'o', 'ෝ': 'o', 'ෞ': 'au', '්': '' };
const roman = t => {
  let o = '';
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (SI_C[c]) { const n = t[i + 1]; if (n in SI_S) { o += SI_C[c] + SI_S[n]; i++; } else o += SI_C[c] + 'a'; }
    else if (SI_V[c]) o += SI_V[c];
    else if (c === 'ං') o += 'ṃ';
    else if (c === 'ඃ') o += 'ḥ';
    else if (c === '\u200D' || c === '\u200C') { }
    else o += c;
  }
  return o;
};
// Sinhala-script Pāḷi → Devanāgarī (strict transliteration). Used for Pāḷi in Hindi mode.
const SI_DC = { 'ක': 'क', 'ඛ': 'ख', 'ග': 'ग', 'ඝ': 'घ', 'ඞ': 'ङ', 'ච': 'च', 'ඡ': 'छ', 'ජ': 'ज', 'ඣ': 'झ', 'ඤ': 'ञ', 'ඥ': 'ज्ञ', 'ට': 'ट', 'ඨ': 'ठ', 'ඩ': 'ड', 'ඪ': 'ढ', 'ණ': 'ण', 'ත': 'त', 'ථ': 'थ', 'ද': 'द', 'ධ': 'ध', 'න': 'न', 'ප': 'प', 'ඵ': 'फ', 'බ': 'ब', 'භ': 'भ', 'ම': 'म', 'ය': 'य', 'ර': 'र', 'ල': 'ल', 'ළ': 'ळ', 'ව': 'व', 'ස': 'स', 'හ': 'ह', 'ශ': 'श', 'ෂ': 'ष', 'ෆ': 'फ़', 'ඟ': 'ङग', 'ඬ': 'णड', 'ඳ': 'नद', 'ඹ': 'मब' };
const SI_DV = { 'අ': 'अ', 'ආ': 'आ', 'ඇ': 'ॲ', 'ඈ': 'ॲ', 'ඉ': 'इ', 'ඊ': 'ई', 'උ': 'उ', 'ඌ': 'ऊ', 'ඍ': 'ऋ', 'ඎ': 'ॠ', 'එ': 'ए', 'ඒ': 'ए', 'ඓ': 'ऐ', 'ඔ': 'ओ', 'ඕ': 'ओ', 'ඖ': 'औ' };
const SI_DS = { 'ා': 'ा', 'ැ': 'ॅ', 'ෑ': 'ॅ', 'ි': 'ि', 'ී': 'ी', 'ු': 'ु', 'ූ': 'ू', 'ෘ': 'ृ', 'ෲ': 'ॄ', 'ෙ': 'े', 'ේ': 'े', 'ෛ': 'ै', 'ො': 'ो', 'ෝ': 'ो', 'ෞ': 'ौ', '්': '्' };
const deva = t => {
  let o = '';
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (SI_DC[c]) { const n = t[i + 1]; if (n in SI_DS) { o += SI_DC[c] + SI_DS[n]; i++; } else o += SI_DC[c]; }
    else if (SI_DV[c]) o += SI_DV[c];
    else if (c === 'ං') o += 'ं';
    else if (c === 'ඃ') o += 'ः';
    else if (c === '\u200D' || c === '\u200C') { }
    else o += c;
  }
  return o;
};
const pTxt = s => lang === 'hi' ? deva(s) : lang !== 'si' ? roman(s) : s;
const paliInline = s => esc(pTxt(s)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

const AP_RE = /(පාරාජික[^\s<,.;:)“”]*|ථුල්ලච්චය[^\s<,.;:)“”]*|දුක්කට[^\s<,.;:)“”]*|අනාපත්ති[^\s<,.;:)“”]*)/g;
const apTermsSi = h => h.split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(AP_RE, w => `<span class="ap ap-${w.startsWith('පාරාජික') ? 'par' : w.startsWith('ථුල්ල') ? 'thu' : w.startsWith('දුක්') ? 'duk' : 'ana'}">${w}</span>`)).join('');
const AP_RE_HI = /(पाराजिक[^\s<,.;:।॥)“”]*|थुल्लच्चय[^\s<,.;:।॥)“”]*|दुक्कट[^\s<,.;:।॥)“”]*|अनापत्ति[^\s<,.;:।॥)“”]*)/g;
const apTermsHi = h => h.split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(AP_RE_HI, w => `<span class="ap ap-${w.startsWith('पाराजिक') ? 'par' : w.startsWith('थुल्ल') ? 'thu' : w.startsWith('दुक्क') ? 'duk' : 'ana'}">${w}</span>`)).join('');
const apTerms = h => lang === 'hi' ? apTermsHi(h) : lang === 'zh' ? apTermsZh(h) : lang === 'ja' ? apTermsJa(h) : lang !== 'si' ? apTermsEn(h) : apTermsSi(h);
// English mode: the same offence colours for the Roman words (pārājika, thullaccaya, dukkaṭa, anāpatti)
const AP_RE_EN = /\b([pP]ārājik[a-zāīūṃ]*|[tT]hullaccay[a-zāīūṃ]*|[dD]ukkaṭ[a-zāīūṃ]*|[aA]nāpatt[a-zāīūṃ]*)/g;
const apTermsEn = h => h.split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(AP_RE_EN, w => { const l = w.toLowerCase(); return `<span class="ap ap-${l.startsWith('pār') ? 'par' : l.startsWith('thu') ? 'thu' : l.startsWith('duk') ? 'duk' : 'ana'}">${w}</span>`; })).join('');
// Chinese mode: colour both Chinese offence terms and any Roman Pāḷi in parentheses
const AP_RE_ZH = /波罗夷|偷兰遮|恶作(?!疑悔|与悔恨|（kukkucca）)|无犯/g;
const apTermsZh = h => apTermsEn(h).split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(AP_RE_ZH, w => `<span class="ap ap-${w === '波罗夷' ? 'par' : w === '偷兰遮' ? 'thu' : w === '恶作' ? 'duk' : 'ana'}">${w}</span>`)).join('');
// Japanese mode: colour both Japanese offence terms and any Roman Pāḷi in parentheses
const AP_RE_JA = /波羅夷|偷蘭遮|悪作|無犯/g;
const apTermsJa = h => apTermsEn(h).split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(AP_RE_JA, w => `<span class="ap ap-${w === '波羅夷' ? 'par' : w === '偷蘭遮' ? 'thu' : w === '悪作' ? 'duk' : 'ana'}">${w}</span>`)).join('');
function blocks(src) {
  const lines = src.split('\n');
  let out = '', stack = [];
  const close = d => { while (stack.length > d) out += `</li></${stack.pop()}>`; };
  let tbl = null;
  const cell = c => { c = c.trim(); if (/^1\. .+\s2\. /.test(c)) return `<ol class="cl">${c.split(/\s+(?=\d+\. )/).map(x => `<li>${apTerms(inline(x.replace(/^\d+\. /, '')))}</li>`).join('')}</ol>`; return apTerms(inline(c)); };
  const flushT = () => { if (!tbl) return; const [hd, ...rows] = tbl; out += `<div class="tbl"><div class="scroll"><table class="kvt"><thead><tr>${hd.map(c => `<th>${inline(c.trim())}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`; tbl = null; };
  for (const raw of lines) {
    if (/^\|/.test(raw)) { close(0); const cs = raw.replace(/^\|/, '').replace(/\|\s*$/, '').replace(/\{\{(\w+)\|/g, '{{$1\u0001').split('|').map(c => c.replace(/\u0001/g, '|')); if (!cs.every(c => /^\s*:?-+:?\s*$/.test(c))) (tbl = tbl || []).push(cs); continue; }
    flushT();
    if (/^=> /.test(raw)) { close(0); out += `<div class="flow">${raw.slice(3).split(' → ').map(x => `<span class="fstep">${cell(x)}</span>`).join('<span class="farr">→</span>')}</div>`; continue; }
    if (/^### /.test(raw)) { close(0); out += `<p class="ih">${inline(raw.slice(4))}</p>`; continue; }
    if (/^!! /.test(raw)) { close(0); out += `<div class="callout">${cell(raw.slice(3))}</div>`; continue; }
    const m = raw.match(/^(\s*)(- |\d+(?:–\d+)?\. )(.*)$/);
    if (m) {
      const d = Math.floor(m[1].length / 2) + 1, tag = m[2] === '- ' ? 'ul' : 'ol';
      if (stack.length < d) { const st = tag === 'ol' ? parseInt(m[2]) : 1; out += `<${tag}${st > 1 ? ` start="${st}"` : ''}><li>`; stack.push(tag); }
      else { close(d); out += '</li><li>'; }
      const num = tag === 'ol' && /–/.test(m[2]) ? `<b>${m[2].trim()}</b> ` : '';
      out += num + apTerms(inline(m[3]));
    } else if (raw.trim()) { close(0); out += `<p>${apTerms(inline(raw))}</p>`; }
  }
  close(0); flushT();
  return out;
}

const tableHTML = (t, cls = '') => `<div class="tbl">${t.cap ? `<p class="cap">${inline(t.cap)}</p>` : ''}<div class="scroll"><table class="${cls}"><thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 && t.head[0] === '#' ? ' class="no"' : ''}>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;

const paliDetails = (txt, label, ref, open, verse) => `<details class="pali"${open ? ' open' : ''}><summary>${esc(label)}${ref ? `<small>${esc(ref)}</small>` : ''}</summary><div class="palibox${verse ? ' verse' : ''}">${paliInline(txt)}</div></details>`;

const spCard = n => `<aside class="sp"><div class="hd">සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය<b>${inline(n.t)}</b></div><div class="bd">${blocks(n.s)}</div>${paliDetails(n.p, 'සමන්තපාසාදිකා පාළි පාඨය', pTxt('පාරාජිකකණ්ඩ-අට්ඨකථා'), false)}</aside>`;

// English: lay the English data (window.PN_EN, same indexes) over the Sinhala data; keys it lacks (Pāḷi) stay.
const enOver = (a, e) => e == null ? a : typeof e === 'string' ? e : Array.isArray(a) ? a.map((x, i) => enOver(x, e[i])) : a && typeof a === 'object' ? Object.fromEntries(Object.keys(a).map(k => [k, enOver(a[k], e[k])])) : a;
const addMarks = h => h.replace(/\{\{a([12])\|(.+?)\}\}/g, '<mark class="add a$1">$2</mark>');
const ruleBox = (r, en, zh, hi, ja, id, ru) => {
  const a2 = /\{\{a2/.test(r.p), L = n => zh ? `由${n ? (n === 'first' ? '第一' : '第二') : ''}随制增补之部分` : hi ? `${n ? (n === 'first' ? 'प्रथम ' : 'द्वितीय ') : ''}अनुपञ्ञत्ति (पूरक नियम) द्वारा जोड़ा गया भाग` : ja ? `${n ? (n === 'first' ? '第一' : '第二') : ''}随制（anupaññatti）により追加された部分` : id ? `Bagian yang ditambahkan oleh aturan tambahan (anupaññatti)${n ? (n === 'first' ? ' pertama' : ' kedua') : ''}` : ru ? `Часть, добавленная${n ? (n === 'first' ? ' первым' : ' вторым') : ''} дополнительным правилом (anupaññatti)` : en ? `Part added by the ${n ? n + ' ' : ''}supplementary rule` : `${n ? (n === 'first' ? 'පළමු ' : 'දෙවන ') : ''}අනුපඤ්ඤත්තියෙන් එක් කළ කොටස`;
  const leg = /\{\{a/.test(r.p) ? `<div class="addleg">${/\{\{a1/.test(r.p) ? `<span><mark class="add a1">&nbsp;</mark> ${L(a2 ? 'first' : '')}</span>` : ''}${a2 ? `<span><mark class="add a2">&nbsp;</mark> ${L('second')}</span>` : ''}</div>` : '';
  return `<div class="rule"><div class="lab">${esc(r.lab)}</div><div class="p">${addMarks(paliInline(r.p))}</div><div class="s">${addMarks(inline(r.s))}</div>${leg}</div>`;
};

const legend = `<div class="legend" aria-label="වර්ණ කේත">
  <span><i style="background:var(--canon)"></i>මූල පාළිය (පාරාජිකපාළි)</span>
  <span><i style="background:var(--kv)"></i>කඞ්ඛාවිතරණී</span>
  <span><i style="background:var(--sp)"></i>සමන්තපාසාදිකා</span>
  <span><i style="background:var(--pali)"></i>පාළි පාඨ</span>
  <span><i style="background:var(--par)"></i>පාරාජිකා</span>
  <span><i style="background:var(--thu)"></i>ථුල්ලච්චය</span>
  <span><i style="background:var(--duk)"></i>දුක්කට</span>
  <span><i style="background:var(--ana)"></i>අනාපත්ති</span>
</div>`;

const KIND = { par: 'පාරාජිකා', thu: 'ථුල්ලච්චය', duk: 'දුක්කට', ana: 'අනාපත්ති' };

// ───────── පළමු පාරාජිකය ─────────
function pageRule(P, KV) {
  const x = 'p' + P.no;
  // English / Chinese / Hindi / Japanese / Indonesian / Russian: text from window.PN_EN / _ZH / _HI / _JA / _ID / _RU (same indexes as PN); Pāḷi stays as it is. Rules without it stay Sinhala (or English for zh/hi/ja/id/ru).
  const Z = lang === 'zh' && window[`P${P.no}_ZH`], H = lang === 'hi' && window[`P${P.no}_HI`], J = lang === 'ja' && window[`P${P.no}_JA`], D = lang === 'id' && window[`P${P.no}_ID`], R = lang === 'ru' && window[`P${P.no}_RU`], E = Z || H || J || D || R || (lang !== 'si' && window[`P${P.no}_EN`]), T = (si, en, zh, hi, ja, id, ru) => Z && zh != null ? zh : H && hi != null ? hi : J && ja != null ? ja : D && id != null ? id : R && ru != null ? ru : E ? en : si;
  if (E) P = enOver(P, E);
  const SRC = (c, si, en, zh, hi, ja, id, ru) => `<p class="secsrc">${T('මූලාශ්‍රය', 'Source', '出处', 'स्रोत', '出典', 'Sumber', 'Источник')}: <span style="color:var(--${c});font-weight:700">${T(si, en, zh, hi, ja, id, ru)}</span></p>`;
  const CANON = SRC('canon', 'පාරාජිකපාළි', 'Pārājikapāḷi (canonical text)', '《波罗夷巴利》（Pārājikapāḷi 原文）', 'पाराजिकपाळि (मूल पालि पाठ)', '『パーラージカ・パーリ』（Pārājikapāḷi 原典）', 'Pārājikapāḷi (teks kanonis)', 'Pārājikapāḷi (канонический текст)'), KVSRC = SRC('kv', 'කඞ්ඛාවිතරණී අට්ඨකථා', 'Kaṅkhāvitaraṇī Commentary', '《疑惑度脱》（Kaṅkhāvitaraṇī）', 'कङ्खावितरणी अट्ठकथा', '『カンカーヴィタラニー』（Kaṅkhāvitaraṇī 註釈書）', 'Kitab Komentar Kaṅkhāvitaraṇī', 'Комментарий Kaṅkhāvitaraṇī');
  let h = (E && !Z && !H && !J && !D && !R ? zhNote() : '') + `<p class="eyebrow">${T(`පාරාජික උද්දේසය · ${P.title} (ශික්ෂාපද ${P.no} / 4)`, `Pārājika Uddesa · ${P.title} (training rule ${P.no} of 4)`, `Pārājika 诵出 · ${P.title}（第 ${P.no} / 4 条学处）`, `पाराजिक उद्देस · ${P.title} (सिक्खापद ${P.no} / 4)`, `波羅夷誦（Pārājika Uddesa）· ${P.title}（第 ${P.no} / 4 学処）`, `Pārājika Uddesa · ${P.title} (aturan latihan ${P.no} dari 4)`, `Pārājika Uddesa · ${P.title} (правило ${P.no} из 4)`)}</p>
  <h2 class="title">${esc(P.name)}</h2>`;

  // ── පටිති 3 ──
  h += `<div class="tabs" role="tablist">${TABS.map(([k, t], i) => `<button role="tab" class="tabbtn" data-t="${k}" aria-selected="${i === 0}">${tr(t)}</button>`).join('')}</div><section class="tab" data-tab="story">`;
  // 1. කථා වස්තුව
  const SS = E && E.short || (window.STORY_SHORT || {})[P.id];
  h += `<h3 class="sec" id="${x}-story"><span class="n">1</span><span class="tt">${tr('කථා වස්තුව')}</span>${SS ? `<button type="button" class="stmode" role="switch" aria-checked="true" aria-label="${T('කෙටි කතා', 'Short story', '简略故事', 'संक्षिप्त कथा', '要約版', 'Kisah ringkas', 'Краткое изложение')}"><span class="o">${T('කෙටි', 'Short', '简略', 'संक्षिप्त', '要約', 'Ringkas', 'Кратко')}</span><span class="o">${T('සම්පූර්ණ', 'Full', '完整', 'पूर्ण', '全文', 'Lengkap', 'Полностью')}</span></button>` : ''}</h3>${CANON}`;
  P.stories.forEach((st, si) => {
    h += `<h4 class="sub" id="${x}-st-${st.id}">1.${si + 1} ${st.title} <span style="font-weight:400;color:var(--ink2);font-size:15px">— ${st.tag}</span></h4>`;
    if (SS && SS[si]) h += `<div class="canon st-short">${blocks(SS[si])}</div>`;
    h += `<div class="canon${SS ? ' st-full' : ''}">`;
    st.stages.forEach((sg, k) => { h += `<h5 class="stage"><b>${k + 1}</b>${sg.h}</h5>${blocks(sg.b)}`; });
    h += `</div>${ruleBox(st.rule, E, Z, H, J, D, R)}${SS ? '<div class="st-full">' : ''}${(st.sp || []).map(spCard).join('')}${SS ? '</div>' : ''}`;
  });

  // 2. පද භාජනීය
  h += `<h3 class="sec" id="${x}-pada"><span class="n">2</span>${tr('පද භාජනීය')}</h3>${CANON}
  <div class="tbl"><table class="pada"><thead><tr><th>#</th><th>${T('පදය', 'Word', '词项', 'पद', '語句', 'Kata', 'Слово')}</th><th>${T('තේරුම', 'Meaning', '释义', 'अर्थ', '意味', 'Makna', 'Значение')}</th></tr></thead><tbody>
  ${P.pada.map((r, i) => `<tr><td class="no">${i + 1}</td><td class="pc">${esc(pTxt(r.w))}</td><td>${inline(r.s)}<details class="pali mini"><summary>පාළි පාඨය<small>${pTxt('පදභාජනීය')}</small></summary><div class="palibox">${paliInline(r.p)}</div></details></td></tr>`).join('')}
  </tbody></table></div>${P.padaSp.map(spCard).join('')}`;

  // 3. විනීතවත්ථු
  h += `<h3 class="sec" id="${x}-vinita"><span class="n">3</span>${tr('විනීතවත්ථු')}</h3>${CANON}`;
  (P.vinita || []).forEach((g, gi) => { h += `<h4 class="sub" id="${x}-vv-${gi + 1}">3.${gi + 1} ${g.h}</h4>${blocks(g.b)}${(g.sp || []).map(spCard).join('')}`; });

  h += `</section><section class="tab" data-tab="kv" hidden>`;
  // 3. කඞ්ඛාවිතරණී
  let n = 0;
  h += `<h3 class="sec" id="${x}-kv"><span class="n">1</span>${tr('කඞ්ඛාවිතරණී වර්ණනාව')}</h3>${KVSRC}`;
  P.kvGroups.forEach((g, gi) => {
    h += `<h4 class="sub" id="${x}-kv-${gi + 1}">1.${gi + 1} ${g.h}</h4>`;
    g.items.forEach(it => {
      n++;
      const src = KV[it.i];
      h += `<article class="card kv" id="kv-${it.i + 1}"><div class="hd"><span class="num">§ ${it.i + 1}</span><h6>${inline(it.t)}</h6></div><div class="bd${src.v ? ' verse' : ''}">${it.table && it.s.includes('{{table}}') ? it.s.split('{{table}}').map(blocks).join(tableHTML(it.table)) : blocks(it.s) + (it.table ? tableHTML(it.table) : '')}</div>${paliDetails(src.t, 'කඞ්ඛාවිතරණී පාළි පාඨය', `§ ${it.i + 1}`, it.open, src.v)}</article>` + (P.kvSp || []).filter(x => x.kv === it.i).map(spCard).join('');
    });
  });

  const rest = (P.kvSp || []).filter(x => x.kv === -1);
  if (rest.length) h += `<h4 class="sub" id="${x}-kv-sp">${T('සමන්තපාසාදිකාවෙන් අමතර විනිශ්චය', 'Further rulings from the Samantapāsādikā', '《普端严》（Samantapāsādikā）补充裁定', 'समन्तपासादिका से अतिरिक्त विनिश्चय', '『サマンタパーサーディカー』（Samantapāsādikā）からの補足裁定', 'Penetapan tambahan dari Samantapāsādikā', 'Дополнительные разъяснения из Samantapāsādikā')}</h4>${rest.map(spCard).join('')}`;

  h += `</section><section class="tab" data-tab="s17" hidden>`;
  // 5. සප්තදසාකාරය
  h += `<h3 class="sec" id="${x}-s17">${tr('සප්තදසාකාරය')}</h3>${KVSRC}
  <div class="tbl"><table class="s17"><thead><tr><th>#</th><th>${T('ආකාරය', 'Aspect', '面向', 'प्रकार', '項目', 'Aspek', 'Аспект')}</th><th>${T('විස්තරය', 'Details', '详述', 'विवरण', '詳細', 'Rincian', 'Подробности')}</th></tr></thead><tbody>
  ${P.s17.map((r, i) => `<tr><td class="no">${i + 1}</td><td class="ak">${esc(r.t)}</td><td>${blocks(r.s)}${(P.s17pali || [5, 6, 8]).includes(i) ? `<details class="pali mini"><summary>පාළි පාඨය<small>${esc(pTxt(r.pt))}</small></summary><div class="palibox">${paliInline(r.p)}</div></details>` : ''}</td></tr>`).join('')}
  </tbody></table></div>`;
  return h + '</section>';
}

// ───────── බාහිර නිදානය ─────────
function pageBN(B) {
  // English / Chinese / Hindi / Japanese / Indonesian / Russian: text from window.BN_EN / _ZH / _HI / _JA / _ID / _RU (same indexes as BN); Pāḷi boxes stay as they are.
  const Z = lang === 'zh' && window.BN_ZH, H = lang === 'hi' && window.BN_HI, J = lang === 'ja' && window.BN_JA, D = lang === 'id' && window.BN_ID, R = lang === 'ru' && window.BN_RU, E = Z || H || J || D || R || (lang !== 'si' && window.BN_EN), eT = (ti, si) => E && E.tabs[ti] && (si == null ? E.tabs[ti] : E.tabs[ti].secs[si]);
  const L = (si, en, zh, hi, ja, id, ru) => Z ? zh : H ? hi : J ? ja : D ? id : R ? ru : E ? en : si;
  const spP = p => p ? `<details class="pali spp"><summary>${L('සමන්තපාසාදිකා පාළි පාඨය', 'Samantapāsādikā Pāḷi text', 'Samantapāsādikā 巴利原文', 'समन्तपासादिका पालि पाठ', 'Samantapāsādikā パーリ原文', 'Teks Pāḷi Samantapāsādikā', 'Палийский текст Samantapāsādikā')}<small>${pTxt('බාහිරනිදානකථා')}</small></summary><div class="palibox">${paliInline(p)}</div></details>` : '';
  let h = (E && ((lang === 'hi' && !H) || (lang === 'ja' && !J) || (lang === 'id' && !D) || (lang === 'ru' && !R)) ? zhNote() : '') + `<p class="eyebrow">${L('හැඳින්වීම', 'Introduction', '引言', 'परिचय', '序論', 'Pengantar', 'Введение')}</p><h2 class="title">${E ? esc(E.title) : 'බාහිර නිදානය'}</h2>
  <p class="secsrc">${L('මූලාශ්‍රය', 'Source', '出处', 'स्रोत', '出典', 'Sumber', 'Источник')}: <span style="color:var(--sp);font-weight:700">${L('සමන්තපාසාදිකා අට්ඨකථා · බාහිරනිදානකථා', 'Samantapāsādikā Commentary · Bāhiranidānakathā', '《普端严》（Samantapāsādikā）· Bāhiranidānakathā', 'समन्तपासादिका अट्ठकथा · बाहिरनिदानकथा', '『サマンタパーサーディカー』（Samantapāsādikā）· Bāhiranidānakathā', 'Kitab Komentar Samantapāsādikā · Bāhiranidānakathā', 'Комментарий Samantapāsādikā · Bāhiranidānakathā')}</span></p>
  <div class="spx">${blocks(E ? E.intro.b : B.intro.b)}</div>${spP(B.intro.p)}`;
  h += `<div class="tabs bn" role="tablist">${B.tabs.map((t0, i) => { const t = eT(i) || t0; return `<button role="tab" class="tabbtn" data-t="${t0.k}" title="${esc(t.t)}" aria-selected="${i === 0}"><span class="tn">${i + 1}</span><span class="tl">${esc(t.st || t.t)}</span><span class="ts">${esc(t.ss || t.st || t.t)}</span></button>`; }).join('')}</div>`;
  B.tabs.forEach((t, ti) => {
    h += `<section class="tab" data-tab="${t.k}"${ti ? ' hidden' : ''}><h3 class="sec" id="bn-${t.k}"><span class="n">${ti + 1}</span>${esc((eT(ti) || t).t)}</h3>`;
    t.secs.forEach((x, si) => { const y = eT(ti, si) || x; h += `<h4 class="sub" id="bn-${t.k}-${si + 1}">${ti + 1}.${si + 1} ${esc(y.h)}</h4><div class="spx">${blocks(y.b)}</div>${spP(x.p)}`; });
    h += '</section>';
  });
  return h;
}

// ───────── නිදාන උද්දේසය ─────────
function pageNid(N, KV) {
  // English / Chinese / Hindi / Japanese / Indonesian / Russian: text from window.NID_EN / _ZH / _HI / _JA / _ID / _RU (same indexes as NID); Pāḷi stays as it is.
  const Z = lang === 'zh' && window.NID_ZH, H = lang === 'hi' && window.NID_HI, J = lang === 'ja' && window.NID_JA, D = lang === 'id' && window.NID_ID, R = lang === 'ru' && window.NID_RU, E = Z || H || J || D || R || (lang !== 'si' && window.NID_EN);
  const L = (si, en, zh, hi, ja, id, ru) => Z ? zh : H ? hi : J ? ja : D ? id : R ? ru : E ? en : si;
  const rng = a => a.length > 1 ? `§ ${a[0] + 1}–${a[a.length - 1] + 1}` : `§ ${a[0] + 1}`;
  let h = (E && !Z && !H && !J && !D && !R ? zhNote() : '') + `<p class="eyebrow">${L('භික්ඛු පාතිමොක්ඛය', 'Bhikkhu Pātimokkha', '比丘波罗提木叉（Bhikkhu Pātimokkha）', 'भिक्खु पातिमोक्ख', '比丘波羅提木叉（Bhikkhu Pātimokkha）', 'Bhikkhu Pātimokkha', 'Bhikkhu Pātimokkha')}</p><h2 class="title">${E ? esc(E.title) : 'නිදාන උද්දේසය'}</h2>
  <div class="tabs" role="tablist"><button role="tab" class="tabbtn" data-t="text" aria-selected="true">${tr('නිදාන පාඨය')}</button><button role="tab" class="tabbtn" data-t="kv" aria-selected="false">${tr('කඞ්ඛාවිතරණී')}</button></div>
  <section class="tab" data-tab="text"><h3 class="sec" id="nid-text"><span class="n">1</span>${L('නිදාන පාඨය', 'The Nidāna text', '序分原文（Nidāna）', 'निदान पाठ', '因縁誦原文（Nidāna）', 'Teks Nidāna', 'Текст Nidāna')}</h3><p class="secsrc">${L('මූලාශ්‍රය', 'Source', '出处', 'स्रोत', '出典', 'Sumber', 'Источник')}: <span style="color:var(--canon);font-weight:700">${L('භික්ඛු පාතිමොක්ඛ පාළිය · නිදානුද්දෙසො', 'Bhikkhu Pātimokkha Pāḷi · Nidānuddeso', 'Bhikkhu Pātimokkha 巴利原文 · Nidānuddeso', 'भिक्खु पातिमोक्ख पाळि · निदानुद्देसो', 'Bhikkhu Pātimokkha パーリ原典 · Nidānuddeso', 'Bhikkhu Pātimokkha Pāḷi · Nidānuddeso', 'Bhikkhu Pātimokkha Pāḷi · Nidānuddeso')}</span></p>
  ${N.text.map((t, i) => { const y = E && E.text[i] || t; return `<div class="rule"><div class="lab">${esc(y.lab)}</div><div class="p">${paliInline(t.p).replace(/\n/g, '<br>')}</div><div class="s">${blocks(y.s)}</div></div>`; }).join('')}</section>
  <section class="tab" data-tab="kv" hidden><h3 class="sec" id="nid-kv"><span class="n">2</span>${L('කඞ්ඛාවිතරණී වර්ණනාව', 'Kaṅkhāvitaraṇī commentary', '《疑惑度脱》（Kaṅkhāvitaraṇī）', 'कङ्खावितरणी अट्ठकथा', '『カンカーヴィタラニー』（Kaṅkhāvitaraṇī）', 'Komentar Kaṅkhāvitaraṇī', 'Комментарий Kaṅkhāvitaraṇī')}</h3><p class="secsrc">${L('මූලාශ්‍රය', 'Source', '出处', 'स्रोत', '出典', 'Sumber', 'Источник')}: <span style="color:var(--kv);font-weight:700">${L('කඞ්ඛාවිතරණී අට්ඨකථා · නිදානවණ්ණනා', 'Kaṅkhāvitaraṇī Commentary · Nidānavaṇṇanā', '《疑惑度脱》（Kaṅkhāvitaraṇī）· Nidānavaṇṇanā', 'कङ्खावितरणी अट्ठकथा · निदानवण्णना', '『カンカーヴィタラニー』（Kaṅkhāvitaraṇī）· Nidānavaṇṇanā', 'Kitab Komentar Kaṅkhāvitaraṇī · Nidānavaṇṇanā', 'Комментарий Kaṅkhāvitaraṇī · Nidānavaṇṇanā')}</span></p>`;
  N.kvGroups.forEach((g, gi) => {
    const eg = E && E.kvGroups[gi];
    h += `<h4 class="sub" id="nid-kv-${gi + 1}">2.${gi + 1} ${esc((eg || g).h)}</h4>`;
    g.items.forEach((it, ii) => {
      const y = eg && eg.items[ii] || it;
      const src = it.i.map(i => KV[i]), verse = it.i.length === 1 && src[0].v;
      h += `<article class="card kv" id="kv-${it.i[0] + 1}"><div class="hd"><span class="num">${rng(it.i)}</span><h6>${inline(y.t)}</h6></div><div class="bd${verse ? ' verse' : ''}">${blocks(y.s)}</div><details class="pali"><summary>${L('කඞ්ඛාවිතරණී පාළි පාඨය', 'Kaṅkhāvitaraṇī Pāḷi text', 'Kaṅkhāvitaraṇī 巴利原文', 'कङ्खावितरणी पालि पाठ', 'Kaṅkhāvitaraṇī パーリ原文', 'Teks Pāḷi Kaṅkhāvitaraṇī', 'Палийский текст Kaṅkhāvitaraṇī')}<small>${rng(it.i)}</small></summary><div class="palibox${verse ? ' verse' : ''}">${src.map(x => `<p class="${x.v && !verse ? 'pv' : ''}">${paliInline(x.t).replace(/\n/g, '<br>')}</p>`).join('')}</div></details></article>`;
    });
  });
  return h + '</section>';
}

// ───────── මුල් පිටුව ─────────
const UDDESA = [
  ['පාරාජික', 4, 'parajika-uddesa', 4], ['සංඝාදිසේස', 13, 'sanghadisesa-uddesa', 0], ['අනියත', 2], ['නිස්සග්ගිය පාචිත්තිය', 30],
  ['පාචිත්තිය', 92], ['පාටිදේසනීය', 4], ['සේඛිය', 75], ['අධිකරණසමථ', 7],
];
function pageHome() {
  const en = lang !== 'si', T = (si, e) => lang === 'zh' ? ZH_EN[e] || e : lang === 'hi' ? HI_EN[e] || e : lang === 'ja' ? JA_EN[e] || e : lang === 'id' ? ID_EN[e] || e : lang === 'ru' ? RU_EN[e] || e : en ? e : si;
  const done = UDDESA.reduce((a, u) => a + (u[3] || 0), 0), total = UDDESA.reduce((a, u) => a + u[1], 0);
  const last = store.get('pm-last'), lastIt = last && NAV.flatMap(g => g.items.flatMap(it => [it, ...(it.kids || [])])).find(x => x.id === last && !x.soon);
  const ico = {
    book: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    wheel: '<svg viewBox="0 0 40 40"><g fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="9"/><path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32"/></g><circle cx="20" cy="20" r="4" fill="currentColor"/></svg>',
    scroll: '<svg viewBox="0 0 24 24"><path d="M7 3h11a2 2 0 0 1 2 2v2h-4M7 3a2 2 0 0 0-2 2v12a2 2 0 0 1-2 2h11a2 2 0 0 0 2-2V5a2 2 0 0 1 2-2M9 8h4M9 12h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrow: '<svg viewBox="0 0 16 16" width="16" height="16"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const secH = (t, c) => `<h3 class="hm-h"><span class="hm-dot ${c}"></span>${t}</h3>`;
  const feat = (id, t, d, ic) => `<a class="hm-feat" href="#${id}"><span class="hm-fi">${ico[ic]}</span><span class="hm-ft"><b>${t}</b><small>${d}</small></span><span class="hm-go">${ico.arrow}</span></a>`;
  const rules = NAV[1].items[1].kids;
  return `<div class="hm">
  <section class="hm-hero">
    <span class="hm-kick">${T('විනය පිටකය', 'Vinaya Piṭaka')}</span>
    <h2>${T('පාතිමොක්ඛ අධ්‍යයනය', 'Pātimokkha Study')}</h2>
    <p>${T('කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන් භික්ඛු පාතිමොක්ඛයේ නිදානය සහ සික්ඛාපද, මූල පාළිය, අට්ඨකථා පාඨ සහ සිංහල පරිවර්තනය සමඟ අධ්‍යයනය කරන්න.', 'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and a Sinhala translation.')}</p>
    <div class="hm-cta"><a class="hm-btn" href="#bahira-nidana">${T('අධ්‍යයනය අරඹන්න', 'Start reading')} ${ico.arrow}</a>${lastIt ? `<a class="hm-btn ghost" href="#${lastIt.id}">${T('නැවත කියවන්න', 'Continue')}: ${esc(tr(lastIt.t))}</a>` : ''}</div>
    <div class="hm-prog"><div class="hm-pt"><span>${T('සකස් කළ සික්ඛාපද', 'Rules prepared')}</span><b>${done} / ${total}</b></div><div class="hm-bar"><i style="width:${Math.max(2, done / total * 100)}%"></i></div></div>
  </section>

  ${secH(tr('හැඳින්වීම'), 'sp')}
  ${feat('bahira-nidana', tr('බාහිර නිදානය'), T('සමන්තපාසාදිකාව අනුව සංගායනා තුන සහ ලංකාවට විනය පැමිණීම', 'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā'), 'book')}

  ${secH(tr('භික්ඛු පාතිමොක්ඛය'), 'kv')}
  ${feat('nidana-uddesa', tr('නිදාන උද්දේසය'), T('නිදාන පාඨය සහ කඞ්ඛාවිතරණී නිදානවණ්ණනාව', 'The Nidāna text and the Kaṅkhāvitaraṇī commentary'), 'wheel')}
  <div class="hm-grid">${UDDESA.map(([n, c, id, d]) => { const ready = d > 0, inner = `<span class="hm-n">${c}</span><b>${esc(n)}</b><small>${T('සික්ඛාපද', 'rules')} ${c}</small><span class="hm-st${ready ? ' on' : ''}">${ready ? `${d} / ${c} ${T('සූදානම්', 'ready')}` : tr('ළඟදී')}</span>`; return id ? `<a class="hm-c${ready ? '' : ' off'}" href="#${id}">${inner}</a>` : `<div class="hm-c off">${inner}</div>`; }).join('')}</div>

  ${secH(tr('පාරාජික උද්දේසය'), 'par')}
  <div class="hm-rules">${rules.map((k, i) => k.soon ? `<div class="hm-r off"><span class="hm-rn">${i + 1}</span><span><b>${esc(tr(k.t).replace(/^\d+\.\s*/, ''))}</b><small>${tr('ළඟදී')}</small></span></div>` : `<a class="hm-r" href="#${k.id}"><span class="hm-rn">${i + 1}</span><span><b>${esc(tr(k.t).replace(/^\d+\.\s*/, ''))}</b><span class="pl">${esc(pTxt(k.pl))}</span></span><span class="hm-go">${ico.arrow}</span></a>`).join('')}</div>

  ${secH(T('වර්ණ සංකේත', 'Colour key'), 'pali')}
  <div class="hm-key">
    <span><i style="background:var(--canon)"></i>${T('මූල පාළිය', 'Canonical Pāḷi')}</span>
    <span><i style="background:var(--kv)"></i>${T('කඞ්ඛාවිතරණී අට්ඨකථාව', 'Kaṅkhāvitaraṇī')}</span>
    <span><i style="background:var(--sp)"></i>${T('සමන්තපාසාදිකා අට්ඨකථාව', 'Samantapāsādikā')}</span>
    <span><i style="background:var(--pali)"></i>${T('පාළි පද', 'Pāḷi terms')}</span>
    <span><i style="background:var(--par)"></i>${T('පාරාජික', 'Pārājika')}</span>
    <span><i style="background:var(--thu)"></i>${T('ථුල්ලච්චය', 'Thullaccaya')}</span>
    <span><i style="background:var(--duk)"></i>${T('දුක්කට', 'Dukkaṭa')}</span>
    <span><i style="background:var(--ana)"></i>${T('අනාපත්ති', 'No offence')}</span>
  </div>
</div>`;
}

// ───────── සෙසු පිටු ─────────
const ph = (eyebrow, title, sub, body) => `<p class="eyebrow">${eyebrow}</p><h2 class="title">${title}</h2><p class="subtitle">${sub}</p><div class="placeholder">${body}</div>`;
// ───────── පාරාජික උද්දේසයේ අවසානය ─────────
const PU_END = {"p": "උද්දිට්ඨා ඛො ආයස්මන්තො චත්තාරො පාරාජිකා ධම්මා, යෙසං භික්ඛු අඤ්ඤතරං වා අඤ්ඤතරං වා ආපජ්ජිත්වා න ලභති භික්ඛූහි සද්ධිං සංවාසං, යථා පුරෙ තථා පච්ඡා, පාරාජිකො හොති අසංවාසො. තත්ථායස්මන්තෙ පුච්ඡාමි – ‘‘කච්චිත්ථ පරිසුද්ධා’’? දුතියම්පි පුච්ඡාමි – ‘‘කච්චිත්ථ පරිසුද්ධා’’? තතියම්පි පුච්ඡාමි – ‘‘කච්චිත්ථ පරිසුද්ධා’’? පරිසුද්ධෙත්ථායස්මන්තො, තස්මා තුණ්හී, එවමෙතං ධාරයාමීති.", "s": "ආයුෂ්මතුනි, **පාරාජිකා ධර්ම සතර** උදෙසන ලදී. මේවායින් යම්කිසි එකකට පැමිණි භික්ෂුව **භික්ෂූන් සමඟ සංවාසය නොලබයි;** පෙර (ගිහි කල) යම් සේ ද, පසු ව ද එසේ ම ය (**යථා පුරෙ තථා පච්ඡා**). පාරාජික වේ; අසංවාස වේ.\n\nඑහි ආයුෂ්මතුන්ගෙන් විචාරමි: “**කිම, මේවායින් පිරිසිදු ද?**” (**කච්චිත්ථ පරිසුද්ධා**) දෙවනුව ද විචාරමි: “කිම, මේවායින් පිරිසිදු ද?” තෙවනුව ද විචාරමි: “කිම, මේවායින් පිරිසිදු ද?”\n\nආයුෂ්මත්හු මෙහි පිරිසිදු ය; එබැවින් නිශ්ශබ්ද ය. මෙය මෙසේ දරමි.", "kv": "!! සිව්වන පාරාජික වර්ණනාව නිමි.\n\n**“උද්දිට්ඨා ඛො ආයස්මන්තො චත්තාරො පාරාජිකා ධම්මා”** (ආයුෂ්මතුනි, පාරාජිකා ධර්ම සතර උදෙසන ලදී) යනු මෙහි උදෙසන ලද පාරාජිකා පමණක් දැක්වීම යි. එකතු කොට ගත් කල වනාහි **සියලු පාරාජිකා විසි හතරක්** යැයි දත යුතු ය. කවර විසි හතර ද?\n\n1. පළමු කොට පාළියෙහි ආ **භික්ෂූන්ගේ පාරාජිකා සතර** ද, **භික්ෂුණීන්ට පමණක් වූ (අසාධාරණ) පාරාජිකා සතර** ද යන **අට** යි.\n2. ඒ අට, **පණ්ඩකාදී එකොළොස් දෙනාගේ** නුසුදුසු බව (**අභබ්බභාව**) නම් වූ පාරාජිකා එකොළොස සමඟ **දහනවය** යි.\n3. ගිහි බව පතන **භික්ෂුණියගේ විබ්භන්ත භාව** (ශාසනයෙන් බැහැර වීම) නම් පාරාජිකය සමඟ **විස්ස** යි.\n4. තවද **ලම්බී, මුදුපිට්ඨික, අනුන්ගේ අංගජාතය මුවින් ගැනීම, අනුන්ගේ අංගජාතය මත හිඳීම** යන මේ සතර වශයෙන් “**අනුලෝම පාරාජිකා සතරක්**” යැයි (ආචාර්යවරු) කියති.\n\nමෙසේ මේ සතර ද පෙර විස්ස ද එකතු කොට සියලු පාරාජිකා **විසි හතරක්** යැයි දත යුතු ය.\n\n### “න ලභති භික්ඛූහි සද්ධිං සංවාසං”\nපොහොය ආදී භේද ඇති **සංවාසය** භික්ෂූන් සමඟ නොලබයි.\n\n### “යථා පුරෙ, තථා පච්ඡා” — පෙර යම් සේ ද, පසු ව ද එසේ ම ය\nපෙර **ගිහි කල** හා **අනුපසම්පන්න කල** යම් සේ ද, පසු ව පාරාජිකයට පැමිණියේ ද එසේ ම **අසංවාස** වේ; ඔහුට භික්ෂූන් සමඟ පොහොය ආදී භේද ඇති සංවාසයක් නැත.\n\n### “තත්ථායස්මන්තෙ පුච්ඡාමි” — එහි ආයුෂ්මතුන්ගෙන් විචාරමි\nඒ පාරාජිකා සතර ගැන ආයුෂ්මතුන්ගෙන් “**කච්චිත්ථ පරිසුද්ධා**” යි විචාරමි.\n\n### “කච්චිත්ථ”\n- **කච්චි එත්ථ** — “මේ පාරාජිකා සතරෙහි කිම, පිරිසිදු ද?” යන අර්ථයි.\n- නොහොත් **කච්චි පරිසුද්ධා අත්ථ** — “කිම, පිරිසිදු වූවහු ද?” යන අර්ථයි (**අත්ථ** = **භවථ**, වූවහු ද).\n\nඉතිරි සියල්ල සෑම තැන ම පැහැදිලි ම ය.\n\n!! කඞ්ඛාවිතරණී නම් වූ පාතිමොක්ඛ වර්ණනාවෙහි පාරාජික වර්ණනාව නිමි.", "kvp": "චතුත්ථපාරාජිකවණ්ණනා නිට්ඨිතා.\n\n**උද්දිට්ඨා** **ඛො ආයස්මන්තො චත්තාරො පාරාජිකා ධම්මා**තිඉදං ඉධ උද්දිට්ඨපාරාජිකපරිදීපනමෙව. සමොධානෙත්වා පන සබ්බානෙව චතුවීසති පාරාජිකානි වෙදිතබ්බානි. කතමානි චතුවීසති? පාළියං ආගතානි තාව භික්ඛූනං චත්තාරි භික්ඛුනීනං අසාධාරණානි චත්තාරීති අට්ඨ, තානි එකාදසන්නං පණ්ඩකාදීනං අභබ්බභාවසඞ්ඛාතෙහි එකාදසහි පාරාජිකෙහි සද්ධිං එකූනවීසති, ගිහිභාවං පත්ථයමානාය භික්ඛුනියා විබ්භන්තභාවපාරාජිකෙන සද්ධිං වීසති, අපරානිපි ලම්බී, මුදුපිට්ඨිකො, පරස්ස අඞ්ගජාතං මුඛෙන ගණ්හාති, පරස්ස අඞ්ගජාතෙ අභිනිසීදතීති ඉමෙසං චතුන්නං වසෙන ‘‘චත්තාරි අනුලොමපාරාජිකානී’’ති වදන්ති, ඉති ඉමානි ච චත්තාරි, පුරිමානි ච වීසතීති සමොධානෙත්වා සබ්බානෙව චතුවීසති පාරාජිකානි වෙදිතබ්බානි. **න ලභති භික්ඛූහි සද්ධිං සංවාස**න්ති උපොසථාදිභෙදං සංවාසං භික්ඛූහි සද්ධිං න ලභති. **යථා පුරෙ, තථා පච්ඡා**ති යථා පුබ්බෙ ගිහිකාලෙ අනුපසම්පන්නකාලෙ ච, පච්ඡා පාරාජිකං ආපන්නොපි තථෙව අසංවාසො හොති, නත්ථි තස්ස භික්ඛූහි සද්ධිං උපොසථාදිභෙදො සංවාසොති. **තත්ථායස්මන්තෙ පුච්ඡාමී**ති තෙසු චතූසු පාරාජිකෙසු ආයස්මන්තෙ ‘‘කච්චිත්ථ පරිසුද්ධා’’ති පුච්ඡාමි. **කච්චිත්ථා**ති කච්චි එත්ථ, එතෙසු චතූසු පාරාජිකෙසු කච්චි පරිසුද්ධාති අත්ථො. අථ වා **කච්චිත්ථ පරිසුද්ධා**ති කච්චි පරිසුද්ධා අත්ථ, භවථාති අත්ථො. සෙසං සබ්බත්ථ උත්තානමෙවාති.\n\nකඞ්ඛාවිතරණියා පාතිමොක්ඛවණ්ණනාය\nපාරාජිකවණ්ණනා නිට්ඨිතා.", "sp": {"t": "අභබ්බ පුද්ගලයන් සහ අනුලෝම පාරාජිකා", "s": "- **නුසුදුසු (අභබ්බ) පුද්ගලයන් එකොළොස් දෙනා:**\n  - **පණ්ඩක, තිරච්ඡානගත, උභතොබ්‍යඤ්ජනක** — වස්තුවෙන් විපන්න වූ, අහේතුක ප්‍රතිසන්ධික තිදෙනා යි. ඔවුනට **ස්වර්ගය වළක්වා නැත; මාර්ගය වළක්වා ඇත.** පැවිද්ද ද ඔවුනට තහනම් බැවින් ඔවුහු ද පාරාජිකයෝ ය.\n  - **ථෙය්‍යසංවාසක, තිත්ථියපක්කන්තක, මාතුඝාතක, පිතුඝාතක, අරහන්තඝාතක, භික්ඛුනීදූසක, ලොහිතුප්පාදක, සඞ්ඝභෙදක** — තම ක්‍රියාවෙන් විපන්න ව නුසුදුසු තැනට පැමිණි අට දෙනා යි.\n  - ඔවුන් අතුරෙන් **ථෙය්‍යසංවාසක, තිත්ථියපක්කන්තක, භික්ඛුනීදූසක** යන තිදෙනාට ස්වර්ගය වළක්වා නැත; මාර්ගය වළක්වා ම ඇත. **අනෙක් පස් දෙනාට දෙක ම වළක්වා ඇත;** ඔවුහු අනතුරු භවයේ නිරයෙහි උපදින්නෝ ය.\n- ගිහි වෙසට කැමැත්ත උපදවා ගිහි ඇඳුම් හැඳි **භික්ෂුණිය** අජ්ඣාචාරයක් නොකළත් එපමණකින් ම ශ්‍රමණියක් නොවේ.\n- **අනුලෝම පාරාජිකා** — දෙදෙනාගේ රාගයෙන් සමාන බවට පැමිණි අයගේ ධර්මය “මෛථුන ධර්මය” යි කියනු ලැබේ. මේ සතර ඒ අර්ථයෙන් මෛථුනය සේවනය නොකොට ම, **මාර්ගය මාර්ගයට ඇතුළු කිරීමෙන් ම** සිදු වන බැවින් මෛථුන පාරාජිකයට අනුලෝම වේ.\n- **සංවාසය** — **පොහොය, පවාරණය, පාතිමොක්ඛ උද්දේශය, සංඝකර්ම** යන භේද ඇති සංවාසය යි.", "p": "**උද්දිට්ඨා** **ඛො ආයස්මන්තො චත්තාරො පාරාජිකා ධම්මා**ති ඉදං ඉධ උද්දිට්ඨපාරාජිකපරිදීපනමෙව. සමොධානෙත්වා පන සබ්බානෙව චතුවීසති පාරාජිකානි වෙදිතබ්බානි. කතමානි චතුවීසති? පාළියං ආගතානි තාව භික්ඛූනං චත්තාරි, භික්ඛුනීනං අසාධාරණානි චත්තාරීති අට්ඨ. එකාදස අභබ්බපුග්ගලා, තෙසු පණ්ඩකතිරච්ඡානගතඋභතොබ්‍යඤ්ජනකා, තයො වත්ථුවිපන්නා අහෙතුකපටිසන්ධිකා, තෙසං සග්ගො අවාරිතො මග්ගො පන වාරිතො, අභබ්බා හි තෙ මග්ගප්පටිලාභාය වත්ථුවිපන්නත්තාති. පබ්බජ්ජාපි නෙසං පටික්ඛිත්තා, තස්මා තෙපි පාරාජිකා. ථෙය්‍යසංවාසකො, තිත්ථියපක්කන්තකො, මාතුඝාතකො, පිතුඝාතකො, අරහන්තඝාතකො, භික්ඛුනීදූසකො, ලොහිතුප්පාදකො, සඞ්ඝභෙදකොති ඉමෙ අට්ඨ අත්තනො කිරියාය විපන්නත්තා අභබ්බට්ඨානං පත්තාති පාරාජිකාව. තෙසු ථෙය්‍යසංවාසකො, තිත්ථියපක්කන්තකො, භික්ඛුනීදූසකොති ඉමෙසං තිණ්ණං සග්ගො අවාරිතො මග්ගො පන වාරිතොව. ඉතරෙසං පඤ්චන්නං උභයම්පි වාරිතං. තෙ හි අනන්තරභවෙ නරකෙ නිබ්බත්තනකසත්තා. ඉති ඉමෙ ච එකාදස, පුරිමා ච අට්ඨාති එකූනවීසති. තෙ ගිහිලිඞ්ගෙ රුචිං උප්පාදෙත්වා ගිහිනිවාසනනිවත්ථාය භික්ඛුනියා සද්ධිං වීසති. සා හි අජ්ඣාචාරවීතික්කමං අකත්වාපි එත්තාවතාව අස්සමණීති ඉමානි තාව වීසති පාරාජිකානි.\n\nඅපරානිපි – ලම්බී, මුදුපිට්ඨිකො, පරස්ස අඞ්ගජාතං මුඛෙන ගණ්හාති, පරස්ස අඞ්ගජාතෙ අභිනිසීදතීති ඉමෙසං චතුන්නං වසෙන චත්තාරි අනුලොමපාරාජිකානීති වදන්ති. එතානි හි යස්මා උභින්නං රාගවසෙන සදිසභාවූපගතානං ධම්මො ‘‘මෙථුනධම්මො’’ති වුච්චති. තස්මා එතෙන පරියායෙන මෙථුනධම්මං අප්පටිසෙවිත්වායෙව කෙවලං මග්ගෙන මග්ගප්පවෙසනවසෙන ආපජ්ජිතබ්බත්තා මෙථුනධම්මපාරාජිකස්ස අනුලොමෙන්තීති අනුලොමපාරාජිකානීති වුච්චන්ති. ඉති ඉමානි ච චත්තාරි පුරිමානි ච වීසතීති සමොධානෙත්වා සබ්බානෙව චතුවීසති පාරාජිකානි වෙදිතබ්බානි.\n\n**න ලභති භික්ඛූහි සද්ධිං සංවාස**න්ති උපොසථ-පවාරණ-පාතිමොක්ඛුද්දෙස-සඞ්ඝකම්මප්පභෙදං භික්ඛූහි සද්ධිං සංවාසං න ලභති. **යථා පුරෙ තථා පච්ඡා**ති යථා පුබ්බෙ ගිහිකාලෙ අනුපසම්පන්නකාලෙ ච පච්ඡා පාරාජිකං ආපන්නොපි තථෙව අසංවාසො හොති. නත්ථි තස්ස භික්ඛූහි සද්ධිං උපොසථපවාරණපාතිමොක්ඛුද්දෙසසඞ්ඝකම්මප්පභෙදො සංවාසොති භික්ඛූහි සද්ධිං සංවාසං න ලභති. **තත්ථායස්මන්තෙ පුච්ඡාමී**ති තෙසු චතූසු පාරාජිකෙසු ආයස්මන්තෙ ‘‘කච්චිත්ථ පරිසුද්ධා’’ති පුච්ඡාමි. **කච්චිත්ථා**ති කච්චි එත්ථ; එතෙසු චතූසු පාරාජිකෙසු කච්චි පරිසුද්ධාති අත්ථො. අථ වා **කච්චිත්ථ පරිසුද්ධා**ති කච්චි පරිසුද්ධා අත්ථ, භවථාති අත්ථො. සෙසං සබ්බත්ථ උත්තානත්ථමෙවාති."}};
function pageUddesaEnd() {
  const E = PU_END;
  return `<h3 class="sec" id="pu-end">පාරාජික උද්දේසයේ අවසානය</h3><p class="secsrc">මූලාශ්‍රය: <span style="color:var(--canon);font-weight:700">පාරාජිකපාළි</span> · <span style="color:var(--kv);font-weight:700">කඞ්ඛාවිතරණී</span> · <span style="color:var(--sp);font-weight:700">සමන්තපාසාදිකා</span></p>
    <div class="rule"><div class="lab">නිගමන පාඨය</div><div class="p">${paliInline(E.p)}</div><div class="s">${blocks(E.s)}</div></div>
    <article class="card kv"><div class="hd"><span class="num">කඞ්ඛා</span><h6>“උද්දිට්ඨා ඛො…” — පාරාජිකා විසි හතර, සංවාසය සහ “කච්චිත්ථ පරිසුද්ධා”</h6></div><div class="bd">${blocks(E.kv)}</div>${paliDetails(E.kvp, 'කඞ්ඛාවිතරණී පාළි පාඨය', 'පාරාජිකකණ්ඩ', false)}</article>
    ${spCard(E.sp)}`;
}

const PAGES = {
  'home': pageHome,
  'bahira-nidana': () => pageBN(window.BN),
  'nidana-uddesa': () => pageNid(window.NID, window.KV_N),
  'sanghadisesa-uddesa': () => ph('භික්ඛු පාතිමොක්ඛය', 'සංඝාදිසේස උද්දේසය', 'ශික්ෂාපද 13', '<b>පසු ව එකතු වේ.</b>'),
  'parajika-uddesa': () => `<p class="eyebrow">භික්ඛු පාතිමොක්ඛය</p><h2 class="title">පාරාජික උද්දේසය</h2><p class="subtitle">පාරාජිකුද්දෙසො</p>
    <div class="rule"><div class="lab">උද්දේස පාඨය</div><div class="p">තත්‍රිමෙ චත්තාරො පාරාජිකා ධම්මා උද්දෙසං ආගච්ඡන්ති.</div><div class="s">එහි මේ පාරාජිකා ධර්ම සතර උද්දේසයට පැමිණෙත්.</div></div>
    <article class="card kv"><div class="hd"><span class="num">කඞ්ඛා</span><h6>“තත්‍රිමෙ චත්තාරො…” පද විවරණය</h6></div><div class="bd">${blocks("දැන් නිදානයට අනතුරු ව එන **“තත්‍රිමෙ චත්තාරො”** යනාදි පාරාජික කාණ්ඩය යමක් ද, එහි:\n\n- **“තත්‍ර”** යනු “පාතිමොක්ඛය උදෙසන්නෙමි” යි මෙසේ කියන ලද ඒ පාතිමොක්ඛයෙහි ය.\n- **“ඉමෙ”** යනු දැන් කිය යුතු දේ ඉදිරියට ගෙන හැර දැක්වීම යි.\n- **“චත්තාරො”** යනු ගණන් සීමාව (සතරක් බව) යි.\n- **“පාරාජිකා”** යනු මේ නම ඇත්තෝ ය.\n- **“ධම්මා”** යනු ආපත්තීහු ය.\n- **“උද්දෙසං ආගච්ඡන්ති”** යනු {{r|ඒ ඒ ආපත්තියේ ස්වරූපයෙන් ම උදෙසිය යුතු බවට පැමිණෙති}} යන්න යි. {{s|නිදානයේ මෙන් “යස්ස සියා ආපත්ති” (යමකුට ආපත්තියක් වේ නම්) යන පොදු වචනයෙන් පමණක් නොවේ.}}")}</div>${paliDetails("ඉදානි යදෙතං නිදානානන්තරං **තත්‍රිමෙ චත්තාරො**තිආදි පාරාජිකකණ්ඩං, තත්ථ **තත්‍රා**ති තස්මිං ‘‘පාතිමොක්ඛං උද්දිසිස්සාමී’’ති එවං වුත්තෙ පාතිමොක්ඛෙ. **ඉමෙ**ති ඉදානි වත්තබ්බානං අභිමුඛීකරණං. **චත්තාරො**ති ගණනපරිච්ඡෙදො. **පාරාජිකා**ති එවංනාමකා. **ධම්මා**ති ආපත්තියො. **උද්දෙසං ආගච්ඡන්තී**ති සරූපෙන උද්දිසිතබ්බතං ආගච්ඡන්ති, න නිදානෙ විය ‘‘යස්ස සියා ආපත්තී’’ති සාධාරණවචනමත්තෙන.", 'කඞ්ඛාවිතරණී පාළි පාඨය', 'පාරාජිකකණ්ඩ', false)}</article>
    <div class="list4">${NAV[1].items[1].kids.map((k, i) => `<a href="#${k.id}" class="${k.soon ? 'off' : ''}"><span class="n">${i + 1}</span><span><b>${esc(k.t.replace(/^\d+\.\s*/, ''))}</b>${k.soon ? '<br><small style="color:var(--ink2)">ළඟදී</small>' : `<br><span class="pl">${esc(k.pl)}</span>`}</span></a>`).join('')}</div>${pageUddesaEnd()}`,
  'parajika-1': () => pageRule(window.P1, window.KV_P1),
  'parajika-2': () => pageRule(window.P2, window.KV_P2),
  'parajika-3': () => pageRule(window.P3, window.KV_P3),
  'parajika-4': () => pageRule(window.P4, window.KV_P4),
};

// ───────── පටුන ─────────
const side = document.getElementById('side'), main = document.getElementById('main');
let navOpen = null, pendingToc = null;
const topOf = cur => { for (const g of NAV) for (const it of g.items) if (it.id === cur || (it.kids || []).some(k => k.id === cur)) return it.id; return null; };
function drawNav(cur) {
  const link = it => `<a href="#${it.id}" class="${it.id === cur ? 'on' : ''} ${it.soon ? 'off' : ''}">${esc(tr(it.t))}${it.soon ? `<span class="soon">${tr('ළඟදී')}</span>` : ''}</a>`;
  const toc = id => `<div class="toc">${tocFor(id).map(([i, t]) => `<a href="#${id}" data-toc="${i}" data-pg="${id}">${esc(tr(t))}</a>`).join('')}</div>`;
  const item = it => {
    const body = it.kids ? `<div class="sub">${it.kids.map(k => link(k) + (k.id === cur && tocFor(k.id) ? toc(k.id) : '')).join('')}</div>` : tocFor(it.id) ? toc(it.id) : '';
    if (!body) return link(it);
    const open = navOpen === it.id;
    return `<div class="nx${open ? ' open' : ''}"><div class="nrow">${link(it)}<button class="ntog" data-tog="${it.id}" aria-expanded="${open}" aria-label="${tr(open ? 'හකුළන්න' : 'දිග හරින්න')}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>${open ? body : ''}</div>`;
  };
  side.innerHTML = `<a href="#home" class="nhome ${cur === 'home' ? 'on' : ''}">${tr('මුල් පිටුව')}</a>` + NAV.map(g => `<div class="grp">${tr(g.grp)}</div>${g.items.map(item).join('')}`).join('');
}

let spy;
function route() {
  let id = location.hash.slice(1) || 'home';
  let anchor = null;
  if (!PAGES[id]) { anchor = id; id = 'parajika-1'; }
  if (!anchor && pendingToc) { anchor = pendingToc; pendingToc = null; }
  if (main.dataset.page !== id) {
    navOpen = topOf(id);
    main.innerHTML = trPage(PAGES[id]());
    main.dataset.page = id;
    if (id !== 'home') store.set('pm-last', id);
    bindPage();
    if (!anchor) window.scrollTo(0, 0);
  }
  drawNav(id);
  document.body.classList.remove('navopen');
  if (anchor) reveal(anchor);
  watch();
}
function showTab(k) {
  main.querySelectorAll('section.tab').forEach(x => x.hidden = x.dataset.tab !== k);
  main.querySelectorAll('.tabbtn').forEach(b => b.setAttribute('aria-selected', b.dataset.t === k));
  watch();
}
function reveal(id) {
  const el = document.getElementById(id); if (!el) return;
  const t = el.closest('section.tab'); if (t && t.hidden) showTab(t.dataset.tab);
  el.scrollIntoView();
}
function bindPage() {
  main.querySelectorAll('.tabbtn').forEach(b => b.addEventListener('click', () => { showTab(b.dataset.t); main.querySelector('.tabs').scrollIntoView(); }));
  const sm = main.querySelector('.stmode');
  if (sm) {
    const setMode = m => { document.body.classList.toggle('story-full', m === 'full'); sm.setAttribute('aria-checked', m === 'short'); };
    setMode(store.get('storyMode') || 'short');
    sm.addEventListener('click', () => { const m = document.body.classList.contains('story-full') ? 'short' : 'full'; store.set('storyMode', m); setMode(m); });
  }
  for (const c of main.querySelectorAll('.stack td')) { let i = 0, q = c; while (q = q.previousElementSibling) i++; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; }
  document.getElementById('openAll')?.addEventListener('click', () => main.querySelectorAll('details.pali').forEach(d => d.open = true));
  document.getElementById('closeAll')?.addEventListener('click', () => main.querySelectorAll('details.pali').forEach(d => d.open = false));
}
function watch() {
  spy?.disconnect();
  const pid = main.dataset.page || ''; if (!tocFor(pid)) return;
  const secs = tocFor(pid).map(([id]) => document.getElementById(id)).filter(x => x && !x.closest('section.tab')?.hidden);
  if (!secs.length) return;
  spy = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) side.querySelectorAll('[data-toc]').forEach(a => a.classList.toggle('cur', a.dataset.toc === e.target.id));
  }, { rootMargin: '-70px 0px -70% 0px' });
  secs.forEach(s => spy.observe(s));
}
side.addEventListener('click', e => {
  const t = e.target.closest('[data-tog]');
  if (t) { navOpen = navOpen === t.dataset.tog ? null : t.dataset.tog; drawNav(main.dataset.page); watch(); return; }
  const a = e.target.closest('a[data-toc]');
  if (!a) return;
  e.preventDefault(); document.body.classList.remove('navopen');
  if (a.dataset.pg !== main.dataset.page) { pendingToc = a.dataset.toc; location.hash = a.dataset.pg; }
  else reveal(a.dataset.toc);
});
addEventListener('hashchange', route);

// ───────── සැකසුම් ─────────
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const $ = id => document.getElementById(id);

// භාෂාව
const EN = {
  'පාතිමොක්ඛ අධ්‍යයනය': 'Pātimokkha Study', 'කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන්': 'Based on the Kaṅkhāvitaraṇī commentary',
  'සිංහල හෝ English අකුරෙන් සොයන්න': 'Search in Sinhala or English letters', 'සොයන්න': 'Search', 'සැකසුම්': 'Settings', 'පටුන': 'Contents',
  'පෙනුම': 'Appearance', 'ආලෝක': 'Light', 'අඳුරු': 'Dark', 'අකුරු ප්‍රමාණය': 'Text size', 'භාෂාව': 'Language', 'යෙදුම': 'App',
  'යෙදුම install කරන්න': 'Install the app', 'Install කරන ආකාරය (Android · iPhone · Windows)': 'How to install (Android · iPhone · Windows)',
  'Offline ZIP ගොනුව බාගන්න': 'Download offline ZIP', 'යාවත්කාලීන පරීක්ෂා කරන්න': 'Check for updates', 'යෙදුම install කරන ආකාරය': 'How to install the app',
  'හැඳින්වීම': 'Introduction', 'භික්ඛු පාතිමොක්ඛය': 'Bhikkhu Pātimokkha', 'බාහිර නිදානය': 'Bāhira Nidāna', 'නිදාන උද්දේසය': 'Nidāna Uddesa',
  'පාරාජික උද්දේසය': 'Pārājika Uddesa', 'සංඝාදිසේස උද්දේසය': 'Saṅghādisesa Uddesa',
  '1. මෙථුනධම්ම සික්ඛාපදය': '1. Methunadhamma Sikkhāpada', '2. අදින්නාදාන සික්ඛාපදය': '2. Adinnādāna Sikkhāpada',
  '3. මනුස්සවිග්ගහ සික්ඛාපදය': '3. Manussaviggaha Sikkhāpada', '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය': '4. Uttarimanussadhamma Sikkhāpada',
  'ළඟදී': 'Soon', 'මුල් පිටුව': 'Home', 'කථා වස්තුව': 'Origin story', 'පද භාජනීය': 'Word analysis', 'විනීතවත්ථු': 'Case rulings',
  'කඞ්ඛාවිතරණී වර්ණනාව': 'Kaṅkhāvitaraṇī commentary', 'කඞ්ඛාවිතරණී': 'Kaṅkhāvitaraṇī', 'සප්තදසාකාරය': 'Seventeen aspects',
  'නිදාන පාඨය': 'Nidāna text', '1. නිදාන පාඨය': '1. Nidāna text',
  'මූලාශ්‍රය:': 'Source:', 'කඞ්ඛාවිතරණී පාළි පාඨය': 'Kaṅkhāvitaraṇī Pāḷi text', 'සමන්තපාසාදිකා පාළි පාඨය': 'Samantapāsādikā Pāḷi text',
  'පාළි පාඨය': 'Pāḷi text', 'සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය': 'Samantapāsādikā ruling',
  'හකුළන්න': 'Collapse', 'දිග හරින්න': 'Expand', 'වසන්න': 'Close',
};
// 简体中文 UI labels (same keys as EN).
const ZH = {
  'පාතිමොක්ඛ අධ්‍යයනය': '波罗提木叉研习', 'කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන්': '依据《疑惑度脱》（Kaṅkhāvitaraṇī）注疏',
  'සිංහල හෝ English අකුරෙන් සොයන්න': '以中文、僧伽罗文或罗马字母搜索', 'සොයන්න': '搜索', 'සැකසුම්': '设置', 'පටුන': '目录',
  'පෙනුම': '外观', 'ආලෝක': '浅色', 'අඳුරු': '深色', 'අකුරු ප්‍රමාණය': '字号', 'භාෂාව': '语言', 'යෙදුම': '应用',
  'යෙදුම install කරන්න': '安装应用', 'Install කරන ආකාරය (Android · iPhone · Windows)': '安装方法（Android · iPhone · Windows）',
  'Offline ZIP ගොනුව බාගන්න': '下载离线 ZIP', 'යාවත්කාලීන පරීක්ෂා කරන්න': '检查更新', 'යෙදුම install කරන ආකාරය': '如何安装应用',
  'හැඳින්වීම': '引言', 'භික්ඛු පාතිමොක්ඛය': '比丘波罗提木叉（Bhikkhu Pātimokkha）', 'බාහිර නිදානය': '外因缘（Bāhira Nidāna）', 'නිදාන උද්දේසය': '因缘诵（Nidāna Uddesa）',
  'පාරාජික උද්දේසය': '波罗夷诵（Pārājika Uddesa）', 'සංඝාදිසේස උද්දේසය': '僧残诵（Saṅghādisesa Uddesa）',
  '1. මෙථුනධම්ම සික්ඛාපදය': '1. 淫欲法学处（Methunadhamma）', '2. අදින්නාදාන සික්ඛාපදය': '2. 不与取学处（Adinnādāna）',
  '3. මනුස්සවිග්ගහ සික්ඛාපදය': '3. 断人命学处（Manussaviggaha）', '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය': '4. 上人法学处（Uttarimanussadhamma）',
  'ළඟදී': '即将推出', 'මුල් පිටුව': '首页',
  'හකුළන්න': '收起', 'දිග හරින්න': '展开', 'වසන්න': '关闭',
};
// Home page in Chinese, keyed by the English text that pageHome passes to T().
const ZH_EN = {
  'Vinaya Piṭaka': '律藏（Vinaya Piṭaka）', 'Pātimokkha Study': '波罗提木叉研习',
  'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and a Sinhala translation.': '依据《疑惑度脱》（Kaṅkhāvitaraṇī）注疏研习比丘波罗提木叉（Bhikkhu Pātimokkha）：巴利原文、注疏与译文。',
  'Start reading': '开始阅读', 'Continue': '继续阅读', 'Rules prepared': '已完成的学处',
  'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': '依《普端严》（Samantapāsādikā）：三次结集与律藏传入兰卡',
  'The Nidāna text and the Kaṅkhāvitaraṇī commentary': '因缘诵原文与《疑惑度脱》（Kaṅkhāvitaraṇī）注疏',
  'rules': '学处', 'ready': '已完成', 'Colour key': '颜色说明', 'Canonical Pāḷi': '巴利圣典', 'Kaṅkhāvitaraṇī': '《疑惑度脱》（Kaṅkhāvitaraṇī）',
  'Samantapāsādikā': '《普端严》（Samantapāsādikā）', 'Pāḷi terms': '巴利词语', 'Pārājika': '波罗夷（Pārājika）', 'Thullaccaya': '偷兰遮（Thullaccaya）',
  'Dukkaṭa': '恶作（Dukkaṭa）', 'No offence': '无犯（Anāpatti）',
};
// हिन्दी UI labels (same keys as EN). No Hindi content yet: in Hindi mode every page shows the English text with hiNote.
const HI = {
  'පාතිමොක්ඛ අධ්‍යයනය': 'पातिमोक्ख अध्ययन', 'කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන්': 'कङ्खावितरणी अट्ठकथा के आधार पर',
  'සිංහල හෝ English අකුරෙන් සොයන්න': 'हिन्दी, रोमन या सिंहल अक्षरों में खोजें', 'සොයන්න': 'खोजें', 'සැකසුම්': 'सेटिंग्स', 'පටුන': 'विषय-सूची',
  'පෙනුම': 'रूप-रंग', 'ආලෝක': 'हल्का', 'අඳුරු': 'गहरा', 'අකුරු ප්‍රමාණය': 'अक्षरों का आकार', 'භාෂාව': 'भाषा', 'යෙදුම': 'ऐप',
  'යෙදුම install කරන්න': 'ऐप इंस्टॉल करें', 'Install කරන ආකාරය (Android · iPhone · Windows)': 'इंस्टॉल करने का तरीका (Android · iPhone · Windows)',
  'Offline ZIP ගොනුව බාගන්න': 'ऑफ़लाइन ZIP डाउनलोड करें', 'යාවත්කාලීන පරීක්ෂා කරන්න': 'अपडेट जाँचें', 'යෙදුම install කරන ආකාරය': 'ऐप इंस्टॉल करने का तरीका',
  'හැඳින්වීම': 'परिचय', 'භික්ඛු පාතිමොක්ඛය': 'भिक्खु पातिमोक्ख', 'බාහිර නිදානය': 'बाहिर निदान (Bāhira Nidāna)', 'නිදාන උද්දේසය': 'निदान उद्देस (Nidāna Uddesa)',
  'පාරාජික උද්දේසය': 'पाराजिक उद्देस (Pārājika Uddesa)', 'සංඝාදිසේස උද්දේසය': 'संघादिसेस उद्देस (Saṅghādisesa Uddesa)',
  '1. මෙථුනධම්ම සික්ඛාපදය': '1. मेथुनधम्म सिक्खापद', '2. අදින්නාදාන සික්ඛාපදය': '2. अदिन्नादान सिक्खापद',
  '3. මනුස්සවිග්ගහ සික්ඛාපදය': '3. मनुस्सविग्गह सिक्खापद', '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය': '4. उत्तरिमनुस्सधम्म सिक्खापद',
  'ළඟදී': 'जल्द ही', 'මුල් පිටුව': 'मुखपृष्ठ',
  'හකුළන්න': 'समेटें', 'දිග හරින්න': 'फैलाएँ', 'වසන්න': 'बंद करें',
};
// Home page in Hindi, keyed by the English text that pageHome passes to T().
const HI_EN = {
  'Vinaya Piṭaka': 'विनय पिटक (Vinaya Piṭaka)', 'Pātimokkha Study': 'पातिमोक्ख अध्ययन',
  'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and a Sinhala translation.': 'कङ्खावितरणी के साथ भिक्खु पातिमोक्ख का अध्ययन: देवनागरी पालि पाठ, अट्ठकथा और हिन्दी अनुवाद।',
  'Start reading': 'पढ़ना शुरू करें', 'Continue': 'आगे पढ़ें', 'Rules prepared': 'तैयार सिक्खापद',
  'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': 'समन्तपासादिका के अनुसार तीन संगीतियाँ और लंका में विनय का आगमन',
  'The Nidāna text and the Kaṅkhāvitaraṇī commentary': 'निदान पाठ और कङ्खावितरणी अट्ठकथा',
  'rules': 'सिक्खापद', 'ready': 'तैयार', 'Colour key': 'रंग संकेत', 'Canonical Pāḷi': 'मूल पालि', 'Kaṅkhāvitaraṇī': 'कङ्खावितरणी',
  'Samantapāsādikā': 'समन्तपासादिका', 'Pāḷi terms': 'पालि शब्द', 'Pārājika': 'पाराजिक (Pārājika)', 'Thullaccaya': 'थुल्लच्चय (Thullaccaya)',
  'Dukkaṭa': 'दुक्कट (Dukkaṭa)', 'No offence': 'अनापत्ति (Anāpatti)',
};
// 日本語 UI labels (same keys as EN).
const JA = {
  'පාතිමොක්ඛ අධ්‍යයනය': '波羅提木叉（Pātimokkha）学習', 'කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන්': '『カンカーヴィタラニー』（Kaṅkhāvitaraṇī）註釈に基づく',
  'සිංහල හෝ English අකුරෙන් සොයන්න': '日本語・ローマ字・シンハラ文字で検索', 'සොයන්න': '検索', 'සැකසුම්': '設定', 'පටුන': '目次',
  'පෙනුම': '外観', 'ආලෝක': 'ライト', 'අඳුරු': 'ダーク', 'අකුරු ප්‍රමාණය': '文字サイズ', 'භාෂාව': '言語', 'යෙදුම': 'アプリ',
  'යෙදුම install කරන්න': 'アプリをインストール', 'Install කරන ආකාරය (Android · iPhone · Windows)': 'インストール方法（Android · iPhone · Windows）',
  'Offline ZIP ගොනුව බාගන්න': 'オフライン ZIP をダウンロード', 'යාවත්කාලීන පරීක්ෂා කරන්න': '更新を確認', 'යෙදුම install කරන ආකාරය': 'アプリのインストール方法',
  'හැඳින්වීම': '序論', 'භික්ඛු පාතිමොක්ඛය': '比丘波羅提木叉（Bhikkhu Pātimokkha）', 'බාහිර නිදානය': '外因縁（Bāhira Nidāna）', 'නිදාන උද්දේසය': '因縁誦（Nidāna Uddesa）',
  'පාරාජික උද්දේසය': '波羅夷誦（Pārājika Uddesa）', 'සංඝාදිසේස උද්දේසය': '僧残誦（Saṅghādisesa Uddesa）',
  '1. මෙථුනධම්ම සික්ඛාපදය': '1. 淫欲法学処（Methunadhamma）', '2. අදින්නාදාන සික්ඛාපදය': '2. 不与取学処（Adinnādāna）',
  '3. මනුස්සවිග්ගහ සික්ඛාපදය': '3. 断人命学処（Manussaviggaha）', '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය': '4. 上人法学処（Uttarimanussadhamma）',
  'ළඟදී': '近日公開', 'මුල් පිටුව': 'ホーム',
  'හකුළන්න': '折りたたむ', 'දිග හරින්න': '展開する', 'වසන්න': '閉じる',
};
// Home page in Japanese, keyed by the English text that pageHome passes to T().
const JA_EN = {
  'Vinaya Piṭaka': '律蔵（Vinaya Piṭaka）', 'Pātimokkha Study': '波羅提木叉（Pātimokkha）学習',
  'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and a Sinhala translation.': '『カンカーヴィタラニー』（Kaṅkhāvitaraṇī）註釈とともに比丘波羅提木叉（Bhikkhu Pātimokkha）を学ぶ：パーリ原典・註釈・日本語訳。',
  'Start reading': '読み始める', 'Continue': '続きを読む', 'Rules prepared': '公開済みの学処',
  'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': '『サマンタパーサーディカー』（Samantapāsādikā）による三結集とランカへの律の伝来',
  'The Nidāna text and the Kaṅkhāvitaraṇī commentary': '因縁誦原典と『カンカーヴィタラニー』（Kaṅkhāvitaraṇī）註釈',
  'rules': '学処', 'ready': '公開済み', 'Colour key': '色分け凡例', 'Canonical Pāḷi': 'パーリ聖典', 'Kaṅkhāvitaraṇī': '『カンカーヴィタラニー』（Kaṅkhāvitaraṇī）',
  'Samantapāsādikā': '『サマンタパーサーディカー』（Samantapāsādikā）', 'Pāḷi terms': 'パーリ語', 'Pārājika': '波羅夷（Pārājika）', 'Thullaccaya': '偷蘭遮（Thullaccaya）',
  'Dukkaṭa': '悪作（Dukkaṭa）', 'No offence': '無犯（Anāpatti）',
};
// Bahasa Indonesia UI labels (same keys as EN).
const ID = {
  'පාතිමොක්ඛ අධ්‍යයනය': 'Studi Pātimokkha', 'කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන්': 'Berdasarkan Kitab Komentar Kaṅkhāvitaraṇī',
  'සිංහල හෝ English අකුරෙන් සොයන්න': 'Cari dalam Bahasa Indonesia, Pāḷi, atau Sinhala', 'සොයන්න': 'Cari', 'සැකසුම්': 'Pengaturan', 'පටුන': 'Daftar Isi',
  'පෙනුම': 'Tampilan', 'ආලෝක': 'Terang', 'අඳුරු': 'Gelap', 'අකුරු ප්‍රමාණය': 'Ukuran teks', 'භාෂාව': 'Bahasa', 'යෙදුම': 'Aplikasi',
  'යෙදුම install කරන්න': 'Pasang aplikasi', 'Install කරන ආකාරය (Android · iPhone · Windows)': 'Cara memasang (Android · iPhone · Windows)',
  'Offline ZIP ගොනුව බාගන්න': 'Unduh ZIP luring', 'යාවත්කාලීන පරීක්ෂා කරන්න': 'Periksa pembaruan', 'යෙදුම install කරන ආකාරය': 'Cara memasang aplikasi',
  'හැඳින්වීම': 'Pengantar', 'භික්ඛු පාතිමොක්ඛය': 'Bhikkhu Pātimokkha', 'බාහිර නිදානය': 'Bāhira Nidāna', 'නිදාන උද්දේසය': 'Nidāna Uddesa',
  'පාරාජික උද්දේසය': 'Pārājika Uddesa', 'සංඝාදිසේස උද්දේසය': 'Saṅghādisesa Uddesa',
  '1. මෙථුනධම්ම සික්ඛාපදය': '1. Methunadhamma Sikkhāpada', '2. අදින්නාදාන සික්ඛාපදය': '2. Adinnādāna Sikkhāpada',
  '3. මනුස්සවිග්ගහ සික්ඛාපදය': '3. Manussaviggaha Sikkhāpada', '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය': '4. Uttarimanussadhamma Sikkhāpada',
  'ළඟදී': 'Segera', 'මුල් පිටුව': 'Beranda', 'කථා වස්තුව': 'Kisah asal mula', 'පද භාජනීය': 'Analisis kata', 'විනීතවත්ථු': 'Penetapan kasus',
  'කඞ්ඛාවිතරණී වර්ණනාව': 'Ulasan Kaṅkhāvitaraṇī', 'කඞ්ඛාවිතරණී': 'Kaṅkhāvitaraṇī', 'සප්තදසාකාරය': 'Tujuh belas aspek',
  'නිදාන පාඨය': 'Teks Nidāna', '1. නිදාන පාඨය': '1. Teks Nidāna',
  'මූලාශ්‍රය:': 'Sumber:', 'කඞ්ඛාවිතරණී පාළි පාඨය': 'Teks Pāḷi Kaṅkhāvitaraṇī', 'සමන්තපාසාදිකා පාළි පාඨය': 'Teks Pāḷi Samantapāsādikā',
  'පාළි පාඨය': 'Teks Pāḷi', 'සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය': 'Penetapan Samantapāsādikā',
  'හකුළන්න': 'Tutup', 'දිග හරින්න': 'Buka', 'වසන්න': 'Tutup',
};
// Home page in Indonesian, keyed by the English text that pageHome passes to T().
const ID_EN = {
  'Vinaya Piṭaka': 'Vinaya Piṭaka', 'Pātimokkha Study': 'Studi Pātimokkha',
  'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and a Sinhala translation.': 'Pelajari Bhikkhu Pātimokkha bersama Kaṅkhāvitaraṇī: teks Pāḷi (aksara Latin), kitab komentar, dan terjemahan Bahasa Indonesia.',
  'Start reading': 'Mulai membaca', 'Continue': 'Lanjutkan', 'Rules prepared': 'Aturan latihan yang tersedia',
  'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': 'Tiga sidang agung dan masuknya Vinaya ke Lanka, menurut Samantapāsādikā',
  'The Nidāna text and the Kaṅkhāvitaraṇī commentary': 'Teks Nidāna dan kitab komentar Kaṅkhāvitaraṇī',
  'rules': 'sikkhāpada', 'ready': 'tersedia', 'Colour key': 'Keterangan warna', 'Canonical Pāḷi': 'Pāḷi Kanonis', 'Kaṅkhāvitaraṇī': 'Kaṅkhāvitaraṇī',
  'Samantapāsādikā': 'Samantapāsādikā', 'Pāḷi terms': 'Istilah Pāḷi', 'Pārājika': 'Pārājika', 'Thullaccaya': 'Thullaccaya',
  'Dukkaṭa': 'Dukkaṭa', 'No offence': 'Anāpatti (tanpa pelanggaran)',
};
// Русский UI labels (same keys as EN).
const RU = {
  'පාතිමොක්ඛ අධ්‍යයනය': 'Изучение Pātimokkha', 'කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන්': 'По комментарию Kaṅkhāvitaraṇī',
  'සිංහල හෝ English අකුරෙන් සොයන්න': 'Поиск на русском, пали или сингальском', 'සොයන්න': 'Поиск', 'සැකසුම්': 'Настройки', 'පටුන': 'Содержание',
  'පෙනුම': 'Оформление', 'ආලෝක': 'Светлая', 'අඳුරු': 'Тёмная', 'අකුරු ප්‍රමාණය': 'Размер текста', 'භාෂාව': 'Язык', 'යෙදුම': 'Приложение',
  'යෙදුම install කරන්න': 'Установить приложение', 'Install කරන ආකාරය (Android · iPhone · Windows)': 'Как установить (Android · iPhone · Windows)',
  'Offline ZIP ගොනුව බාගන්න': 'Скачать офлайн-ZIP', 'යාවත්කාලීන පරීක්ෂා කරන්න': 'Проверить обновления', 'යෙදුම install කරන ආකාරය': 'Как установить приложение',
  'හැඳින්වීම': 'Введение', 'භික්ඛු පාතිමොක්ඛය': 'Bhikkhu Pātimokkha', 'බාහිර නිදානය': 'Bāhira Nidāna', 'නිදාන උද්දේසය': 'Nidāna Uddesa',
  'පාරාජික උද්දේසය': 'Pārājika Uddesa', 'සංඝාදිසේස උද්දේසය': 'Saṅghādisesa Uddesa',
  '1. මෙථුනධම්ම සික්ඛාපදය': '1. Methunadhamma Sikkhāpada', '2. අදින්නාදාන සික්ඛාපදය': '2. Adinnādāna Sikkhāpada',
  '3. මනුස්සවිග්ගහ සික්ඛාපදය': '3. Manussaviggaha Sikkhāpada', '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය': '4. Uttarimanussadhamma Sikkhāpada',
  'ළඟදී': 'Скоро', 'මුල් පිටුව': 'Главная', 'කථා වස්තුව': 'История возникновения', 'පද භාජනීය': 'Разбор слов', 'විනීතවත්ථු': 'Разбор случаев',
  'කඞ්ඛාවිතරණී වර්ණනාව': 'Комментарий Kaṅkhāvitaraṇī', 'කඞ්ඛාවිතරණී': 'Kaṅkhāvitaraṇī', 'සප්තදසාකාරය': 'Семнадцать аспектов',
  'නිදාන පාඨය': 'Текст Nidāna', '1. නිදාන පාඨය': '1. Текст Nidāna',
  'මූලාශ්‍රය:': 'Источник:', 'කඞ්ඛාවිතරණී පාළි පාඨය': 'Палийский текст Kaṅkhāvitaraṇī', 'සමන්තපාසාදිකා පාළි පාඨය': 'Палийский текст Samantapāsādikā',
  'පාළි පාඨය': 'Палийский текст', 'සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය': 'Разъяснение Samantapāsādikā',
  'හකුළන්න': 'Свернуть', 'දිග හරින්න': 'Развернуть', 'වසන්න': 'Закрыть',
};
// Home page in Russian, keyed by the English text that pageHome passes to T().
const RU_EN = {
  'Vinaya Piṭaka': 'Vinaya Piṭaka', 'Pātimokkha Study': 'Изучение Pātimokkha',
  'Study the Bhikkhu Pātimokkha with the Kaṅkhāvitaraṇī: the Pāḷi text, the commentary and a Sinhala translation.': 'Изучайте Bhikkhu Pātimokkha с комментарием Kaṅkhāvitaraṇī: палийский текст (латиницей), комментарий и перевод на русский язык.',
  'Start reading': 'Начать чтение', 'Continue': 'Продолжить', 'Rules prepared': 'Подготовлено правил',
  'The three councils and the arrival of the Vinaya in Lanka, per the Samantapāsādikā': 'Три собора и прибытие Vinaya на Ланку согласно Samantapāsādikā',
  'The Nidāna text and the Kaṅkhāvitaraṇī commentary': 'Текст Nidāna и комментарий Kaṅkhāvitaraṇī',
  'rules': 'правил', 'ready': 'готово', 'Colour key': 'Цветовые обозначения', 'Canonical Pāḷi': 'Канонический пали', 'Kaṅkhāvitaraṇī': 'Kaṅkhāvitaraṇī',
  'Samantapāsādikā': 'Samantapāsādikā', 'Pāḷi terms': 'Палийские термины', 'Pārājika': 'Pārājika', 'Thullaccaya': 'Thullaccaya',
  'Dukkaṭa': 'Dukkaṭa', 'No offence': 'Anāpatti (без нарушения)',
};
// Chinese / Hindi / Japanese / Indonesian / Russian mode: pages that are not yet translated show the English text, with this note.
const zhNote = () => lang === 'zh' ? '<p class="zhnote">本页尚无中文译文，暂以英文显示。</p>' : lang === 'hi' ? '<p class="zhnote">इस पृष्ठ का हिन्दी अनुवाद अभी उपलब्ध नहीं है, इसलिए यह अंग्रेज़ी में दिखाया गया है।</p>' : lang === 'ja' ? '<p class="zhnote">このページの日本語訳はまだ準備中のため、英語で表示しています。</p>' : lang === 'id' ? '<p class="zhnote">Terjemahan Bahasa Indonesia untuk halaman ini belum tersedia, sehingga ditampilkan dalam Bahasa Inggris.</p>' : lang === 'ru' ? '<p class="zhnote">Перевод этой страницы на русский язык пока готовится, поэтому текст показан на английском языке.</p>' : '';
let lang = ['en', 'zh', 'hi', 'ja', 'id', 'ru'].includes(store.get('pm-lang')) ? store.get('pm-lang') : 'si';
tr = s => lang === 'zh' && ZH[s] || lang === 'hi' && HI[s] || lang === 'ja' && JA[s] || lang === 'id' && ID[s] || lang === 'ru' && RU[s] || lang !== 'si' && EN[s] || s;
const LABELS = ['කඞ්ඛාවිතරණී පාළි පාඨය', 'සමන්තපාසාදිකා පාළි පාඨය', 'සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය', 'පාළි පාඨය', 'මූලාශ්‍රය:'];
trPage = h => lang !== 'si' ? LABELS.reduce((x, k) => x.split(`>${k}`).join(`>${tr(k)}`).split(`${k}<`).join(`${tr(k)}<`), h) : h;
const applyLang = () => {
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = tr(e.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(e => e.placeholder = tr(e.dataset.i18nPh));
  document.querySelectorAll('[data-i18n-label]').forEach(e => e.setAttribute('aria-label', tr(e.dataset.i18nLabel)));
  $('langBtn').textContent = lang === 'zh' ? '中' : lang === 'hi' ? 'हि' : lang === 'ja' ? '日' : lang === 'id' ? 'ID' : lang === 'ru' ? 'RU' : lang === 'en' ? 'EN' : 'සිං';
  $('langSeg').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
};
const setLang = l => { lang = l; INDEX = null; store.set('pm-lang', l); applyLang(); const p = main.dataset.page; main.dataset.page = ''; const y = scrollY; route(); if (p) scrollTo(0, y); };
$('langBtn').addEventListener('click', () => setLang(lang === 'si' ? 'en' : lang === 'en' ? 'zh' : lang === 'zh' ? 'hi' : lang === 'hi' ? 'ja' : lang === 'ja' ? 'id' : lang === 'id' ? 'ru' : 'si'));
$('langSeg').addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); });

// අකුරු ප්‍රමාණය
let fs = +store.get('pm-fs') || 17;
const applyFs = () => { document.documentElement.style.setProperty('--fs', fs + 'px'); $('fsVal').textContent = fs; };
applyFs();
$('fsUp').addEventListener('click', () => { fs = Math.min(24, fs + 1); applyFs(); store.set('pm-fs', fs); });
$('fsDown').addEventListener('click', () => { fs = Math.max(13, fs - 1); applyFs(); store.set('pm-fs', fs); });

// තේමාව
const setTheme = t => {
  document.documentElement.dataset.theme = t;
  $('themeSeg').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.th === t));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#2a1a10' : '#7a320a');
};
setTheme(store.get('pm-theme') === 'dark' ? 'dark' : 'light');
$('themeSeg').addEventListener('click', e => { const b = e.target.closest('[data-th]'); if (b) { setTheme(b.dataset.th); store.set('pm-theme', b.dataset.th); } });

// සැකසුම් පැනලය
const setPanel = $('setPanel'), setBtn = $('setBtn');
const openSet = o => { setPanel.hidden = !o; setBtn.setAttribute('aria-expanded', o); };
setBtn.addEventListener('click', e => { e.stopPropagation(); openSet(setPanel.hidden); closeSearch(); });
document.addEventListener('click', e => { if (!setPanel.hidden && !setPanel.contains(e.target)) openSet(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { openSet(false); closeSearch(); $('installModal').hidden = true; } });

// පටුන: desktop හි හකුළයි / දිග හරියි (මතක තබා ගනී), කුඩා තිරවල ලිස්සා එයි
const isDesk = () => matchMedia('(min-width:961px)').matches;
const syncNavBtn = () => $('menuBtn').setAttribute('aria-expanded', isDesk() ? !document.body.classList.contains('navhide') : document.body.classList.contains('navopen'));
if (store.get('pm-nav') === 'hide') document.body.classList.add('navhide');
$('menuBtn').addEventListener('click', () => {
  if (isDesk()) store.set('pm-nav', document.body.classList.toggle('navhide') ? 'hide' : 'show');
  else document.body.classList.toggle('navopen');
  syncNavBtn();
});
syncNavBtn(); matchMedia('(min-width:961px)').addEventListener('change', syncNavBtn);
$('scrim').addEventListener('click', () => document.body.classList.remove('navopen'));

// ───────── ටෝස්ට් ─────────
const toast = (msg, btn, fn, ms = 6000) => {
  const t = $('toast'); $('toastMsg').textContent = msg; const b = $('toastBtn');
  b.hidden = !btn; if (btn) { b.textContent = btn; b.onclick = () => { t.hidden = true; fn(); }; }
  t.hidden = false; clearTimeout(toast.h); if (!btn) toast.h = setTimeout(() => t.hidden = true, ms);
};

// ───────── Install ─────────
let deferredPrompt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; $('installBtn').hidden = false; });
addEventListener('appinstalled', () => { $('installBtn').hidden = true; toast(lang === 'zh' ? '应用已安装。' : lang === 'hi' ? 'ऐप इंस्टॉल हो गया।' : lang === 'ja' ? 'アプリがインストールされました。' : lang === 'id' ? 'Aplikasi terpasang.' : lang === 'ru' ? 'Приложение установлено.' : lang === 'en' ? 'App installed.' : 'යෙදුම install විය.'); });
$('installBtn').addEventListener('click', async () => { if (!deferredPrompt) return showInstallHelp(); deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; $('installBtn').hidden = true; openSet(false); });
const INSTALL = {
  si: [
    ['Android (Chrome)', ['ඉහළ දකුණු කෙළවරේ ⋮ මෙනුව ඔබන්න.', '“යෙදුම install කරන්න” හෝ “Add to Home screen” තෝරන්න.', '“Install” ඔබන්න. යෙදුම මුල් තිරයේ හා යෙදුම් ලැයිස්තුවේ පෙනේ.']],
    ['iPhone / iPad (Safari)', ['මෙම පිටුව Safari වලින් විවෘත කරන්න.', 'පහළ ඇති Share (⬆︎) බොත්තම ඔබන්න.', '“Add to Home Screen” තෝරා “Add” ඔබන්න.']],
    ['Windows / Mac (Chrome · Edge)', ['ලිපින තීරුවේ දකුණු පස ඇති install (⊕ හෝ ▭↓) අයිකනය ඔබන්න.', 'නැතහොත් ⋮ මෙනුව → “Cast, save and share” / “Apps” → “Install” තෝරන්න.', 'යෙදුම වෙනම කවුළුවක, Start මෙනුවේ හා desktop එකේ ලැබේ.']],
    ['Offline ZIP', ['සැකසුම් → “Offline ZIP ගොනුව බාගන්න”.', 'ZIP ගොනුව extract කරන්න.', 'ඇතුළත ඇති index.html ගොනුව ඕනෑම browser එකකින් විවෘත කරන්න. අන්තර්ජාලය අවශ්‍ය නැත.']],
  ],
  zh: [
    ['Android (Chrome)', ['点按右上角的 ⋮ 菜单。', '选择“安装应用”或“添加到主屏幕”。', '应用图标会出现在主屏幕上，无需网络也能打开。']],
    ['iPhone / iPad (Safari)', ['用 Safari 打开本页。', '点按“分享”（⬆︎）按钮。', '选择“添加到主屏幕”，然后点“添加”。']],
    ['Windows / Mac (Chrome · Edge)', ['点按地址栏右侧的安装图标（⊕ 或 ▭↓）。', '或在 ⋮ 菜单 →“投放、保存和分享”/“应用”→“安装”。', '应用会在独立窗口中打开，并出现在开始菜单中。']],
    ['Offline ZIP', ['设置 →“下载离线 ZIP”。', '解压 ZIP 文件。', '用任意浏览器打开其中的 index.html，无需网络。']],
  ],
  hi: [
    ['Android (Chrome)', ['ऊपर दाईं ओर ⋮ मेनू पर टैप करें।', '“ऐप इंस्टॉल करें” या “होम स्क्रीन में जोड़ें” चुनें।', '“इंस्टॉल” पर टैप करें। ऐप होम स्क्रीन और ऐप सूची में दिखेगा।']],
    ['iPhone / iPad (Safari)', ['यह पृष्ठ Safari में खोलें।', 'शेयर (⬆︎) बटन पर टैप करें।', '“Add to Home Screen” चुनें, फिर “Add” पर टैप करें।']],
    ['Windows / Mac (Chrome · Edge)', ['पता बार के दाईं ओर इंस्टॉल आइकन (⊕ या ▭↓) पर क्लिक करें।', 'या ⋮ मेनू → “Cast, save and share” / “Apps” → “Install” चुनें।', 'ऐप अपनी अलग विंडो में खुलता है और स्टार्ट मेनू में दिखता है।']],
    ['Offline ZIP', ['सेटिंग्स → “ऑफ़लाइन ZIP डाउनलोड करें”।', 'ZIP फ़ाइल को extract करें।', 'उसके अंदर की index.html किसी भी ब्राउज़र में खोलें। इंटरनेट की ज़रूरत नहीं है।']],
  ],
  ja: [
    ['Android (Chrome)', ['右上の ⋮ メニューをタップします。', '「アプリをインストール」または「ホーム画面に追加」を選択します。', '「インストール」をタップするとホーム画面に表示され、オフラインでも開けます。']],
    ['iPhone / iPad (Safari)', ['このページを Safari で開きます。', '共有（⬆︎）ボタンをタップします。', '「ホーム画面に追加」を選び、「追加」をタップします。']],
    ['Windows / Mac (Chrome · Edge)', ['アドレスバー右側のインストールアイコン（⊕ または ▭↓）をクリックします。', 'または ⋮ メニュー →「キャスト、保存、共有」/「アプリ」→「インストール」。', '独立したウィンドウで開き、スタートメニューにも追加されます。']],
    ['Offline ZIP', ['設定 →「オフライン ZIP をダウンロード」。', 'ZIP ファイルを解凍します。', '中の index.html を任意のブラウザで開きます。インターネット不要です。']],
  ],
  id: [
    ['Android (Chrome)', ['Ketuk menu ⋮ di kanan atas.', 'Pilih “Instal aplikasi” atau “Tambahkan ke layar utama”.', 'Ketuk “Instal”. Aplikasi akan muncul di layar utama dan dapat dibuka secara luring.']],
    ['iPhone / iPad (Safari)', ['Buka halaman ini di Safari.', 'Ketuk tombol Bagikan (⬆︎).', 'Pilih “Tambahkan ke Layar Utama”, lalu ketuk “Tambah”.']],
    ['Windows / Mac (Chrome · Edge)', ['Klik ikon pasang (⊕ atau ▭↓) di sebelah kanan bilah alamat.', 'Atau menu ⋮ → “Cast, simpan, dan bagikan” / “Aplikasi” → “Instal”.', 'Aplikasi akan terbuka di jendela terpisah dan muncul di menu Start.']],
    ['Offline ZIP', ['Pengaturan → “Unduh ZIP luring”.', 'Ekstrak berkas ZIP tersebut.', 'Buka index.html di dalamnya dengan peramban apa saja tanpa internet.']],
  ],
  ru: [
    ['Android (Chrome)', ['Нажмите меню ⋮ в правом верхнем углу.', 'Выберите «Установить приложение» или «Добавить на главный экран».', 'Нажмите «Установить». Значок появится на главном экране, и приложение будет работать офлайн.']],
    ['iPhone / iPad (Safari)', ['Откройте эту страницу в Safari.', 'Нажмите кнопку «Поделиться» (⬆︎).', 'Выберите «На экран „Домой“» и нажмите «Добавить».']],
    ['Windows / Mac (Chrome · Edge)', ['Нажмите значок установки (⊕ или ▭↓) справа в адресной строке.', 'Или меню ⋮ → «Трансляция, сохранение и отправка» / «Приложения» → «Установить».', 'Приложение откроется в отдельном окне и появится в меню «Пуск».']],
    ['Offline ZIP', ['Настройки → «Скачать офлайн-ZIP».', 'Распакуйте ZIP-архив.', 'Откройте index.html внутри архива в любом браузере без интернета.']],
  ],
  en: [
    ['Android (Chrome)', ['Tap the ⋮ menu at the top right.', 'Choose “Install app” or “Add to Home screen”.', 'Tap “Install”. The app appears on your home screen and app list.']],
    ['iPhone / iPad (Safari)', ['Open this page in Safari.', 'Tap the Share (⬆︎) button.', 'Choose “Add to Home Screen”, then “Add”.']],
    ['Windows / Mac (Chrome · Edge)', ['Click the install icon (⊕ or ▭↓) at the right of the address bar.', 'Or ⋮ menu → “Cast, save and share” / “Apps” → “Install”.', 'The app opens in its own window and appears in the Start menu.']],
    ['Offline ZIP', ['Settings → “Download offline ZIP”.', 'Extract the ZIP file.', 'Open index.html inside it in any browser. No internet is needed.']],
  ],
};
const showInstallHelp = () => {
  openSet(false);
  const ua = navigator.userAgent, cur = /iPhone|iPad|iPod/.test(ua) ? 1 : /Android/.test(ua) ? 0 : 2;
  $('imBody').innerHTML = (deferredPrompt ? `<button class="btn-pri" id="imInstall">⬇ ${esc(tr('යෙදුම install කරන්න'))}</button>` : '') +
    (INSTALL[lang] || INSTALL.en).map(([h, st], i) => `<details class="im"${i === cur ? ' open' : ''}><summary>${esc(h)}</summary><ol>${st.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>`).join('');
  $('imInstall')?.addEventListener('click', () => { $('installModal').hidden = true; $('installBtn').click(); });
  $('installModal').hidden = false;
};
$('installHelpBtn').addEventListener('click', showInstallHelp);
$('imClose').addEventListener('click', () => $('installModal').hidden = true);
$('installModal').addEventListener('click', e => { if (e.target.id === 'installModal') $('installModal').hidden = true; });
if (location.protocol === 'file:') $('zipLink').hidden = true;
else if (!/github\.io$|^localhost$|^127\./.test(location.hostname)) $('zipLink').href = 'https://forestmonastery.github.io/Patimokkha/kv-study-offline.zip';

// ───────── Offline හා ස්වයංක්‍රීය යාවත්කාලීන කිරීම ─────────
const updStatus = m => $('updStatus').textContent = m;
const fmtDate = d => new Date(d).toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'hi' ? 'hi-IN' : lang === 'ja' ? 'ja-JP' : lang === 'id' ? 'id-ID' : lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-GB' : 'si-LK', { dateStyle: 'medium', timeStyle: 'short' });
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    const sw = () => navigator.serviceWorker.controller || reg.active;
    const ask = () => sw()?.postMessage({ type: 'check' });
    navigator.serviceWorker.addEventListener('message', ({ data }) => {
      if (data.type === 'status') updStatus((lang === 'zh' ? '可离线使用 · 版本 ' : lang === 'hi' ? 'ऑफ़लाइन उपयोग के लिए तैयार · संस्करण ' : lang === 'ja' ? 'オフライン対応 · バージョン ' : lang === 'id' ? 'Siap luring · versi ' : lang === 'ru' ? 'Готово к офлайн-работе · версия ' : lang === 'en' ? 'Offline ready · version ' : 'Offline භාවිතයට සූදානම් · අනුවාදය ') + data.v + (data.t ? ` · ${fmtDate(data.t)}` : ''));
      // පිටුව විවෘත කළ විගසම යාවත්කාලීනයක් ලැබුණොත් ස්වයංක්‍රීයව නැවුම් කරයි; පසුව නම් බොත්තමක් පෙන්වයි
      if (data.type === 'updated' && performance.now() < 10000 && !sessionStorage.getItem('pm-reloaded')) { sessionStorage.setItem('pm-reloaded', '1'); location.reload(); return; }
      if (data.type === 'updated') toast(lang === 'zh' ? `已下载更新（${data.files.length} 个部分）。` : lang === 'hi' ? `अपडेट डाउनलोड हो गया (${data.files.length} भाग)।` : lang === 'ja' ? `更新をダウンロードしました（${data.files.length} 件）。` : lang === 'id' ? `Pembaruan diunduh (${data.files.length} bagian).` : lang === 'ru' ? `Обновление загружено (частей: ${data.files.length}).` : lang === 'en' ? `Update downloaded (${data.files.length} part${data.files.length > 1 ? 's' : ''}).` : `නව යාවත්කාලීනයක් ලැබුණා (කොටස් ${data.files.length}).`, lang === 'zh' ? '重新加载' : lang === 'hi' ? 'फिर से लोड करें' : lang === 'ja' ? '再読み込み' : lang === 'id' ? 'Muat ulang' : lang === 'ru' ? 'Перезагрузить' : lang === 'en' ? 'Reload' : 'නැවුම් කරන්න', () => location.reload());
      if (data.type === 'uptodate' && data.manual) toast(lang === 'zh' ? '已是最新版本。' : lang === 'hi' ? 'ऐप पहले से अद्यतन है।' : lang === 'ja' ? '最新バージョンです。' : lang === 'id' ? 'Sudah versi terbaru.' : lang === 'ru' ? 'Установлена последняя версия.' : lang === 'en' ? 'Already up to date.' : 'යෙදුම යාවත්කාලීනයි.');
      if (data.type === 'offline' && data.manual) toast(lang === 'zh' ? '离线：无法检查更新。' : lang === 'hi' ? 'ऑफ़लाइन: अपडेट जाँच नहीं सके।' : lang === 'ja' ? 'オフライン：更新を確認できません。' : lang === 'id' ? 'Luring: tidak dapat memeriksa pembaruan.' : lang === 'ru' ? 'Офлайн: не удалось проверить обновления.' : lang === 'en' ? 'Offline: could not check for updates.' : 'අන්තර්ජාලය නැත. යාවත්කාලීන පරීක්ෂා කළ නොහැක.');
    });
    navigator.serviceWorker.ready.then(() => { sw()?.postMessage({ type: 'status' }); ask(); });
    addEventListener('online', ask);
    setInterval(ask, 30 * 60 * 1000);
    $('updBtn').addEventListener('click', () => { sw() ? sw().postMessage({ type: 'check', manual: true }) : reg.update(); });
  }).catch(() => { $('updBtn').hidden = true; });
} else { $('updBtn').hidden = true; updStatus(location.protocol === 'file:' ? (lang === 'zh' ? '离线副本（ZIP）。' : lang === 'hi' ? 'ऑफ़लाइन प्रति (ZIP)।' : lang === 'ja' ? 'オフライン版（ZIP）。' : lang === 'id' ? 'Salinan luring (ZIP).' : lang === 'ru' ? 'Офлайн-копия (ZIP).' : lang === 'en' ? 'Offline copy (ZIP).' : 'Offline පිටපත (ZIP).') : ''); }

// ───────── සෙවුම ─────────
const strip = s => String(s || '').replace(/\{\{\w+\|/g, '').replace(/\}\}|\[\[|\]\]|\*\*|^#+ |^!! |^\s*[-|]/gm, '').replace(/-{3,}|:?-{2,}:?/g, ' ').replace(/[*|]/g, ' ').replace(/[\u200c\u200d]/g, '').replace(/\s+/g, ' ').trim();
const norm = s => strip(s).toLowerCase();
// සිංහල / පාළි / Singlish → පොදු ලතින් "හැඩය" (සෙවීම සඳහා)
const ROM = (() => {
  const C = { 'ක':'k','ඛ':'k','ග':'g','ඝ':'g','ඞ':'n','ඟ':'ng','ච':'c','ඡ':'c','ජ':'j','ඣ':'j','ඤ':'n','ඥ':'gn','ඦ':'nj','ට':'t','ඨ':'t','ඩ':'d','ඪ':'d','ණ':'n','ඬ':'nd','ත':'t','ථ':'t','ද':'d','ධ':'d','න':'n','ඳ':'nd','ප':'p','ඵ':'p','බ':'b','භ':'b','ම':'m','ඹ':'mb','ය':'y','ර':'r','ල':'l','ව':'v','ශ':'s','ෂ':'s','ස':'s','හ':'h','ළ':'l','ෆ':'f' };
  const V = { 'අ':'a','ආ':'a','ඇ':'a','ඈ':'a','ඉ':'i','ඊ':'i','උ':'u','ඌ':'u','ඍ':'ri','ඎ':'ri','එ':'e','ඒ':'e','ඓ':'ai','ඔ':'o','ඕ':'o','ඖ':'au' };
  const S = { 'ා':'a','ැ':'a','ෑ':'a','ි':'i','ී':'i','ු':'u','ූ':'u','ෘ':'ru','ෲ':'ru','ෙ':'e','ේ':'e','ෛ':'ai','ො':'o','ෝ':'o','ෞ':'au','ෟ':'lu' };
  const isV = ch => 'aeiou'.includes(ch);
  return str => {
    const out = []; // [ch, srcIndex]
    const s = String(str);
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (C[ch]) {
        for (const c of C[ch]) out.push([c, i]);
        let j = i + 1; while (s[j] === '\u200d' || s[j] === '\u200c') j++;
        const nx = s[j];
        if (nx === '්') { i = j; continue; }
        if (S[nx]) { for (const c of S[nx]) out.push([c, j]); i = j; continue; }
        out.push(['a', i]); continue;
      }
      if (V[ch]) { for (const c of V[ch]) out.push([c, i]); continue; }
      if (ch === 'ං') { out.push(['m', i]); continue; }
      if (ch === 'ඃ') { out.push(['h', i]); continue; }
      if (S[ch] || ch === '්' || ch === '\u200d' || ch === '\u200c') continue;
      let l = ch.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (l === 'w') l = 'v'; else if (l === 'ŋ') l = 'm'; else if (l === 'x') l = 'ks'; else if (l === 'z') l = 's'; else if (l === 'q') l = 'k';
      if (/[a-z0-9]/.test(l)) { for (const c of l) out.push([c, i]); }
      else out.push([' ', i]);
    }
    // h ව්‍යඤ්ජනයකට පසු ඉවත් කිරීම (kh→k, th→t, sh→s …) සහ දෙවරක් ආ අකුරු එකක් කිරීම
    const r = [];
    for (const p of out) {
      const prev = r[r.length - 1];
      if (p[0] === 'h' && prev && !isV(prev[0]) && prev[0] !== ' ') continue;
      if (prev && prev[0] === p[0]) continue;
      r.push(p);
    }
    for (let k = 0; k < r.length - 1; k++) if (r[k][0] === 'm' && 'kg'.includes(r[k + 1][0])) r[k] = ['n', r[k][1]];
    let t = '', m = [];
    for (const [c, i] of r) { if (c === ' ' && (t.endsWith(' ') || !t)) continue; t += c; m.push(i); }
    return { s: t, m };
  };
})();
let INDEX = null;
const buildIndex = () => {
  const I = [], add = (pg, id, crumb, title, text, pali) => I.push({ pg, id, crumb, title: strip(title), text: strip(text), pali: strip(pali), n: norm(title + ' ' + text + ' ' + (pali || '')) });
  const fin = () => I.forEach(e => { e.r = ROM(e.n).s; e.rt = ROM(e.title).s; });
  const nm = id => tr(NAV.flatMap(g => g.items.flatMap(it => [it, ...(it.kids || [])])).find(x => x.id === id)?.t || id);
  if (window.BN) {
    add('bahira-nidana', 'main', nm('bahira-nidana'), nm('bahira-nidana'), window.BN.intro.b, window.BN.intro.p);
    window.BN.tabs.forEach((t, ti) => t.secs.forEach((x, si) => add('bahira-nidana', `bn-${t.k}-${si + 1}`, `${nm('bahira-nidana')} › ${t.t}`, `${ti + 1}.${si + 1} ${x.h}`, x.b, x.p)));
    const Z = lang === 'zh' && window.BN_ZH || lang === 'hi' && window.BN_HI || lang === 'ja' && window.BN_JA || lang === 'id' && window.BN_ID || lang === 'ru' && window.BN_RU;
    if (Z) { add('bahira-nidana', 'main', nm('bahira-nidana'), Z.title, Z.intro.b); Z.tabs.forEach((t, ti) => t.secs.forEach((x, si) => add('bahira-nidana', `bn-${window.BN.tabs[ti].k}-${si + 1}`, `${nm('bahira-nidana')} › ${t.t}`, `${ti + 1}.${si + 1} ${x.h}`, x.b))); }
  }
  if (window.NID) {
    window.NID.text.forEach(t => add('nidana-uddesa', 'nid-text', nm('nidana-uddesa'), t.lab, t.s, t.p));
    window.NID.kvGroups.forEach((g, gi) => g.items.forEach(it => add('nidana-uddesa', `kv-${it.i[0] + 1}`, `${nm('nidana-uddesa')} › ${g.h}`, it.t, it.s, it.i.map(i => window.KV_N[i].t).join(' '))));
    const Z = lang === 'zh' && window.NID_ZH || lang === 'hi' && window.NID_HI || lang === 'ja' && window.NID_JA || lang === 'id' && window.NID_ID || lang === 'ru' && window.NID_RU;
    if (Z) { Z.text.forEach(t => add('nidana-uddesa', 'nid-text', nm('nidana-uddesa'), t.lab, t.s)); Z.kvGroups.forEach((g, gi) => g.items.forEach((it, ii) => add('nidana-uddesa', `kv-${window.NID.kvGroups[gi].items[ii].i[0] + 1}`, `${nm('nidana-uddesa')} › ${g.h}`, it.t, it.s))); }
  }
  for (const [pg, f] of Object.entries(PAGE_DATA)) {
    const [P, KV] = f(); if (!P) continue; const x = 'p' + P.no, c = nm(pg);
    P.stories.forEach(st => add(pg, `${x}-st-${st.id}`, `${c} › ${tr('කථා වස්තුව')}`, st.title, st.stages.map(sg => sg.h + ' ' + sg.b).join(' ') + ' ' + st.rule.s, st.rule.p));
    P.pada.forEach(r => add(pg, `${x}-pada`, `${c} › ${tr('පද භාජනීය')}`, r.w, r.s, r.p));
    (P.vinita || []).forEach((g, gi) => add(pg, `${x}-vv-${gi + 1}`, `${c} › ${tr('විනීතවත්ථු')}`, g.h, g.b));
    P.kvGroups.forEach(g => g.items.forEach(it => add(pg, `kv-${it.i + 1}`, `${c} › ${g.h}`, it.t, it.s, KV[it.i].t)));
    [...(P.padaSp || []), ...(P.kvSp || []), ...P.stories.flatMap(s => s.sp || []), ...(P.vinita || []).flatMap(g => g.sp || [])].forEach(n => add(pg, n.kv >= 0 ? `kv-${n.kv + 1}` : `${x}-kv`, `${c} › සමන්තපාසාදිකා`, n.t, n.s, n.p));
    P.s17.forEach((r, i) => add(pg, `${x}-s17`, `${c} › ${tr('සප්තදසාකාරය')}`, `${i + 1}. ${r.t}`, r.s, r.p));
    const Z = lang === 'zh' && window[`P${P.no}_ZH`] || lang === 'hi' && window[`P${P.no}_HI`] || lang === 'ja' && window[`P${P.no}_JA`] || lang === 'id' && window[`P${P.no}_ID`] || lang === 'ru' && window[`P${P.no}_RU`];
    if (Z) {
      const Q = enOver(P, Z);
      Q.stories.forEach(st => add(pg, `${x}-st-${st.id}`, `${c} › ${tr('කථා වස්තුව')}`, st.title, st.stages.map(sg => sg.h + ' ' + sg.b).join(' ') + ' ' + st.rule.s));
      Q.pada.forEach(r => add(pg, `${x}-pada`, `${c} › ${tr('පද භාජනීය')}`, r.w, r.s));
      (Q.vinita || []).forEach((g, gi) => add(pg, `${x}-vv-${gi + 1}`, `${c} › ${tr('විනීතවත්ථු')}`, g.h, g.b));
      Q.kvGroups.forEach(g => g.items.forEach(it => add(pg, `kv-${it.i + 1}`, `${c} › ${g.h}`, it.t, it.s)));
      [...(Q.padaSp || []), ...(Q.kvSp || []), ...Q.stories.flatMap(s => s.sp || []), ...(Q.vinita || []).flatMap(g => g.sp || [])].forEach(n => add(pg, n.kv >= 0 ? `kv-${n.kv + 1}` : `${x}-kv`, `${c} › ${lang === 'hi' ? 'समन्तपासादिका' : 'Samantapāsādikā'}`, n.t, n.s));
      Q.s17.forEach((r, i) => add(pg, `${x}-s17`, `${c} › ${tr('සප්තදසාකාරය')}`, `${i + 1}. ${r.t}`, r.s));
    }
  }
  fin();
  return I;
};
const hsQ = $('hsQ'), hsPanel = $('hsPanel');
// t පාඨයේ [a,b) කොටස mark කර කෙටි උපුටනයක්
const cut = (t, a, b) => { let s0 = Math.max(0, a - 60); while (s0 > 0 && /[\u0DCA-\u0DDF\u0DF2\u0DF3\u200c\u200d\u0D82\u0D83]/.test(t[s0])) s0--; return (s0 ? '…' : '') + esc(t.slice(s0, a)) + `<mark>${esc(t.slice(a, b))}</mark>` + esc(t.slice(b, b + 110)) + (b + 110 < t.length ? '…' : ''); };
const isLat = w => /[a-z]/.test(w);
const wkey = w => isLat(w) ? ROM(w).s.trim() : w;
const has = (e, w, k) => isLat(w) ? e.r.includes(k) : e.n.includes(w);
// පාඨය තුළ වචනය සොයා පරාසය දෙයි (Singlish නම් ROM සිතියම මගින්)
const find = (t, w, k) => {
  if (!t) return null;
  if (!isLat(w)) { const i = t.toLowerCase().indexOf(w); return i < 0 ? null : [i, i + w.length]; }
  const R = ROM(t), i = R.s.indexOf(k); if (i < 0) return null;
  let a = R.m[i], b = R.m[i + k.length - 1] + 1;
  while (b < t.length && /[\u0DCA-\u0DDF\u0DF2\u0DF3\u200c\u200d\u0D82\u0D83]/.test(t[b])) b++;
  return [a, b];
};
let hits = [];
const runSearch = () => {
  const q = norm(hsQ.value); $('hsX').hidden = !hsQ.value;
  const words = q.split(' ').filter(Boolean).map(w => [w, wkey(w)]).filter(([w, k]) => k.length >= (isLat(w) ? 2 : 1));
  if (q.length < 2 || !words.length) { hsPanel.hidden = true; return; }
  INDEX = INDEX || buildIndex();
  const [w0, k0] = words[0], full = isLat(q) ? ROM(q).s.trim() : q;
  hits = INDEX.map(e => { if (!words.every(([w, k]) => has(e, w, k))) return null; let sc = 0; if (isLat(q) ? e.rt.includes(full) : e.title.toLowerCase().includes(q)) sc += 10; if (isLat(q) ? e.r.includes(full) : e.n.includes(q)) sc += 3; return [sc, e]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 60).map(x => x[1]);
  $('hsMeta').textContent = hits.length ? (lang === 'zh' ? `${hits.length}${hits.length === 60 ? '+' : ''} 条结果` : lang === 'hi' ? `${hits.length}${hits.length === 60 ? '+' : ''} परिणाम` : lang === 'ja' ? `${hits.length}${hits.length === 60 ? '+' : ''} 件の結果` : lang === 'id' ? `${hits.length}${hits.length === 60 ? '+' : ''} hasil` : lang === 'ru' ? `Результатов: ${hits.length}${hits.length === 60 ? '+' : ''}` : lang === 'en' ? `${hits.length}${hits.length === 60 ? '+' : ''} results` : `ප්‍රතිඵල ${hits.length}${hits.length === 60 ? '+' : ''}`) : (lang === 'zh' ? '没有结果。' : lang === 'hi' ? 'कोई परिणाम नहीं।' : lang === 'ja' ? '結果が見つかりません。' : lang === 'id' ? 'Tidak ada hasil.' : lang === 'ru' ? 'Ничего не найдено.' : lang === 'en' ? 'No results.' : 'ප්‍රතිඵල නැත.');
  $('hsRes').innerHTML = hits.map((e, i) => {
    let pl = false, r = find(e.text, w0, k0), src = e.text;
    if (!r && (r = find(e.pali, w0, k0))) { src = e.pali; pl = true; }
    const sn = r ? cut(src, r[0], r[1]) : esc(e.text.slice(0, 160)) + (e.text.length > 160 ? '…' : '');
    const tr0 = find(e.title, w0, k0), tt = tr0 ? esc(e.title.slice(0, tr0[0])) + `<mark>${esc(e.title.slice(tr0[0], tr0[1]))}</mark>` + esc(e.title.slice(tr0[1])) : esc(e.title);
    return `<li><a href="#${e.pg}" data-hit="${i}"><span class="hs-c">${esc(e.crumb)}</span><b>${tt}</b><span class="hs-s${pl ? ' pl' : ''}">${sn}</span></a></li>`;
  }).join('');
  hsPanel.hidden = false;
};
const closeSearch = () => { hsPanel.hidden = true; document.body.classList.remove('searching'); if (document.activeElement === hsQ) hsQ.blur(); };
const goHit = e => {
  closeSearch(); hsQ.blur(); document.body.classList.remove('navopen');
  const flash = () => { const el = document.getElementById(e.id); if (el) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); } };
  if (main.dataset.page !== e.pg) { pendingToc = e.id === 'main' ? null : e.id; location.hash = e.pg; setTimeout(flash, 60); }
  else if (e.id !== 'main') { reveal(e.id); flash(); } else scrollTo(0, 0);
};
let hsT;
hsQ.addEventListener('input', () => { clearTimeout(hsT); hsT = setTimeout(runSearch, 120); });
hsQ.addEventListener('focus', () => { openSet(false); if (hsQ.value.trim().length >= 2) runSearch(); });
$('hsForm').addEventListener('submit', e => { e.preventDefault(); runSearch(); if (hits[0]) goHit(hits[0]); });
$('hsX').addEventListener('click', () => { hsQ.value = ''; $('hsX').hidden = true; hsPanel.hidden = true; hsQ.focus(); });
hsQ.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });
$('hsRes').addEventListener('click', e => { const a = e.target.closest('[data-hit]'); if (a) { e.preventDefault(); goHit(hits[+a.dataset.hit]); } });
$('hsOpen').addEventListener('click', () => { openSet(false); document.body.classList.add('searching'); hsQ.focus(); });
// පිටුවේ වෙනත් තැනක click කළ විට සෙවුම පෙර ප්‍රමාණයට
document.addEventListener('click', e => { if (document.body.classList.contains('searching') && !hsPanel.contains(e.target) && !e.target.closest('#hsForm,#hsOpen')) closeSearch(); });
applyLang();

const topEl = document.querySelector('header.top');
const setTopH = () => document.documentElement.style.setProperty('--toph', topEl.offsetHeight + 'px');
setTopH(); new ResizeObserver(setTopH).observe(topEl);
route();
}
