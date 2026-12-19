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
      { id: 'parajika-3', t: '3. මනුස්සවිග්ගහ සික්ඛාපදය', soon: true },
      { id: 'parajika-4', t: '4. උත්තරිමනුස්සධම්ම සික්ඛාපදය', soon: true },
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
const PAGE_DATA = { 'parajika-1': () => [window.P1, window.KV_P1], 'parajika-2': () => [window.P2, window.KV_P2] };
const tocFor = id => PAGE_DATA[id] ? TOC(id.slice(-1)) : id === 'bahira-nidana' && window.BN ? window.BN.tabs.map((t, i) => [`bn-${t.k}`, `${i + 1}. ${t.t}`])
  : id === 'nidana-uddesa' && window.NID ? [['nid-text', '1. නිදාන පාඨය'], ...window.NID.kvGroups.map((g, i) => [`nid-kv-${i + 1}`, `2.${i + 1} ${g.h}`])] : null;

// ───────── සලකුණු → HTML ─────────
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline = s => esc(s)
  .replace(/\{\{([res])\|(.+?)\}\}/g, (m, k, x) => `<mark class="${k}">${x}</mark>`)
  .replace(/\{\{(par|thu|duk|ana)\|(.+?)\}\}/g, (m, k, x) => `<mark class="k-${k}">${x}</mark>`)
  .replace(/\{\{c\|(.+?)\}\}/g, '<mark class="cl" title="මූල පාළියේ නැති, පැහැදිලි කිරීමට එක් කළ සටහන">$1</mark>')
  .replace(/\[\[(.+?)\]\]/g, '<span class="pl">$1</span>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
const paliInline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

const AP_RE = /(පාරාජික[^\s<,.;:)“”]*|ථුල්ලච්චය[^\s<,.;:)“”]*|දුක්කට[^\s<,.;:)“”]*|අනාපත්ති[^\s<,.;:)“”]*)/g;
const apTerms = h => h.split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(AP_RE, w => `<span class="ap ap-${w.startsWith('පාරාජික') ? 'par' : w.startsWith('ථුල්ල') ? 'thu' : w.startsWith('දුක්') ? 'duk' : 'ana'}">${w}</span>`)).join('');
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
      if (stack.length < d) { out += `<${tag}><li>`; stack.push(tag); }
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

const spCard = n => `<aside class="sp"><div class="hd">සමන්තපාසාදිකා අට්ඨකථා විනිශ්චය<b>${inline(n.t)}</b></div><div class="bd">${blocks(n.s)}</div>${paliDetails(n.p, 'සමන්තපාසාදිකා පාළි පාඨය', 'පාරාජිකකණ්ඩ-අට්ඨකථා', false)}</aside>`;

const addMarks = h => h.replace(/\{\{a([12])\|(.+?)\}\}/g, '<mark class="add a$1">$2</mark>');
const ruleBox = r => {
  const leg = /\{\{a/.test(r.p) ? `<div class="addleg">${/\{\{a1/.test(r.p) ? `<span><mark class="add a1">&nbsp;</mark> ${/\{\{a2/.test(r.p) ? 'පළමු ' : ''}අනුපඤ්ඤත්තියෙන් එක් කළ කොටස</span>` : ''}${/\{\{a2/.test(r.p) ? '<span><mark class="add a2">&nbsp;</mark> දෙවන අනුපඤ්ඤත්තියෙන් එක් කළ කොටස</span>' : ''}</div>` : '';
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
  let h = `<p class="eyebrow">පාරාජික උද්දේසය · ${P.title} (ශික්ෂාපද ${P.no} / 4)</p>
  <h2 class="title">${P.name}</h2>`;

  // ── පටිති 3 ──
  h += `<div class="tabs" role="tablist">${TABS.map(([k, t], i) => `<button role="tab" class="tabbtn" data-t="${k}" aria-selected="${i === 0}">${t}</button>`).join('')}</div><section class="tab" data-tab="story">`;
  // 1. කථා වස්තුව
  h += `<h3 class="sec" id="${x}-story"><span class="n">1</span>කථා වස්තුව</h3><p class="secsrc">මූලාශ්‍රය: <span style="color:var(--canon);font-weight:700">පාරාජිකපාළි</span></p>`;
  P.stories.forEach((st, si) => {
    h += `<h4 class="sub" id="${x}-st-${st.id}">1.${si + 1} ${st.title} <span style="font-weight:400;color:var(--ink2);font-size:15px">— ${st.tag}</span></h4><div class="canon">`;
    st.stages.forEach((sg, k) => { h += `<h5 class="stage"><b>${k + 1}</b>${sg.h}</h5>${blocks(sg.b)}`; });
    h += `</div>${ruleBox(st.rule)}${(st.sp || []).map(spCard).join('')}`;
  });

  // 2. පද භාජනීය
  h += `<h3 class="sec" id="${x}-pada"><span class="n">2</span>පද භාජනීය</h3><p class="secsrc">මූලාශ්‍රය: <span style="color:var(--canon);font-weight:700">පාරාජිකපාළි</span></p>
  <div class="tbl"><table class="pada"><thead><tr><th>#</th><th>පදය</th><th>තේරුම</th></tr></thead><tbody>
  ${P.pada.map((r, i) => `<tr><td class="no">${i + 1}</td><td class="pc">${esc(r.w)}</td><td>${inline(r.s)}<details class="pali mini"><summary>පාළි පාඨය<small>පදභාජනීය</small></summary><div class="palibox">${paliInline(r.p)}</div></details></td></tr>`).join('')}
  </tbody></table></div>${P.padaSp.map(spCard).join('')}`;

  // 3. විනීතවත්ථු
  h += `<h3 class="sec" id="${x}-vinita"><span class="n">3</span>විනීතවත්ථු</h3><p class="secsrc">මූලාශ්‍රය: <span style="color:var(--canon);font-weight:700">පාරාජිකපාළි</span></p>`;
  (P.vinita || []).forEach((g, gi) => { h += `<h4 class="sub" id="${x}-vv-${gi + 1}">3.${gi + 1} ${g.h}</h4>${blocks(g.b)}${(g.sp || []).map(spCard).join('')}`; });

  h += `</section><section class="tab" data-tab="kv" hidden>`;
  // 3. කඞ්ඛාවිතරණී
  let n = 0;
  h += `<h3 class="sec" id="${x}-kv"><span class="n">1</span>කඞ්ඛාවිතරණී වර්ණනාව</h3><p class="secsrc">මූලාශ්‍රය: <span style="color:var(--kv);font-weight:700">කඞ්ඛාවිතරණී අට්ඨකථා</span></p>`;
  P.kvGroups.forEach((g, gi) => {
    h += `<h4 class="sub" id="${x}-kv-${gi + 1}">1.${gi + 1} ${g.h}</h4>`;
    g.items.forEach(it => {
      n++;
      const src = KV[it.i];
      h += `<article class="card kv" id="kv-${it.i + 1}"><div class="hd"><span class="num">§ ${it.i + 1}</span><h6>${inline(it.t)}</h6></div><div class="bd${src.v ? ' verse' : ''}">${it.table && it.s.includes('{{table}}') ? it.s.split('{{table}}').map(blocks).join(tableHTML(it.table)) : blocks(it.s) + (it.table ? tableHTML(it.table) : '')}</div>${paliDetails(src.t, 'කඞ්ඛාවිතරණී පාළි පාඨය', `§ ${it.i + 1}`, it.open, src.v)}</article>` + (P.kvSp || []).filter(x => x.kv === it.i).map(spCard).join('');
    });
  });

  const rest = (P.kvSp || []).filter(x => x.kv === -1);
  if (rest.length) h += `<h4 class="sub" id="${x}-kv-sp">සමන්තපාසාදිකාවෙන් අමතර විනිශ්චය</h4>${rest.map(spCard).join('')}`;

  h += `</section><section class="tab" data-tab="s17" hidden>`;
  // 5. සප්තදසාකාරය
  h += `<h3 class="sec" id="${x}-s17">සප්තදසාකාරය</h3><p class="secsrc">මූලාශ්‍රය: <span style="color:var(--kv);font-weight:700">කඞ්ඛාවිතරණී අට්ඨකථා</span></p>
  <div class="tbl"><table class="s17"><thead><tr><th>#</th><th>ආකාරය</th><th>විස්තරය</th></tr></thead><tbody>
  ${P.s17.map((r, i) => `<tr><td class="no">${i + 1}</td><td class="ak">${esc(r.t)}</td><td>${blocks(r.s)}${(P.s17pali || [5, 6, 8]).includes(i) ? `<details class="pali mini"><summary>පාළි පාඨය<small>${esc(r.pt)}</small></summary><div class="palibox">${paliInline(r.p)}</div></details>` : ''}</td></tr>`).join('')}
  </tbody></table></div>`;
  return h + '</section>';
}

// ───────── බාහිර නිදානය ─────────
function pageBN(B) {
  const spP = p => p ? `<details class="pali spp"><summary>සමන්තපාසාදිකා පාළි පාඨය<small>බාහිරනිදානකථා</small></summary><div class="palibox">${paliInline(p)}</div></details>` : '';
  let h = `<p class="eyebrow">හැඳින්වීම</p><h2 class="title">බාහිර නිදානය</h2>
  <p class="secsrc">මූලාශ්‍රය: <span style="color:var(--sp);font-weight:700">සමන්තපාසාදිකා අට්ඨකථා · බාහිරනිදානකථා</span></p>
  <div class="spx">${blocks(B.intro.b)}</div>${spP(B.intro.p)}`;
  h += `<div class="tabs bn" role="tablist">${B.tabs.map((t, i) => `<button role="tab" class="tabbtn" data-t="${t.k}" title="${esc(t.t)}" aria-selected="${i === 0}"><span class="tn">${i + 1}</span><span class="tl">${esc(t.st || t.t)}</span><span class="ts">${esc(t.ss || t.st || t.t)}</span></button>`).join('')}</div>`;
  B.tabs.forEach((t, ti) => {
    h += `<section class="tab" data-tab="${t.k}"${ti ? ' hidden' : ''}><h3 class="sec" id="bn-${t.k}"><span class="n">${ti + 1}</span>${esc(t.t)}</h3>`;
    t.secs.forEach((x, si) => { h += `<h4 class="sub" id="bn-${t.k}-${si + 1}">${ti + 1}.${si + 1} ${esc(x.h)}</h4><div class="spx">${blocks(x.b)}</div>${spP(x.p)}`; });
    h += '</section>';
  });
  return h;
}

// ───────── නිදාන උද්දේසය ─────────
function pageNid(N, KV) {
  const rng = a => a.length > 1 ? `§ ${a[0] + 1}–${a[a.length - 1] + 1}` : `§ ${a[0] + 1}`;
  let h = `<p class="eyebrow">භික්ඛු පාතිමොක්ඛය</p><h2 class="title">නිදාන උද්දේසය</h2>
  <div class="tabs" role="tablist"><button role="tab" class="tabbtn" data-t="text" aria-selected="true">නිදාන පාඨය</button><button role="tab" class="tabbtn" data-t="kv" aria-selected="false">කඞ්ඛාවිතරණී</button></div>
  <section class="tab" data-tab="text"><h3 class="sec" id="nid-text"><span class="n">1</span>නිදාන පාඨය</h3><p class="secsrc">මූලාශ්‍රය: <span style="color:var(--canon);font-weight:700">භික්ඛු පාතිමොක්ඛ පාළිය · නිදානුද්දෙසො</span></p>
  ${N.text.map(t => `<div class="rule"><div class="lab">${esc(t.lab)}</div><div class="p">${paliInline(t.p).replace(/\n/g, '<br>')}</div><div class="s">${blocks(t.s)}</div></div>`).join('')}</section>
  <section class="tab" data-tab="kv" hidden><h3 class="sec" id="nid-kv"><span class="n">2</span>කඞ්ඛාවිතරණී වර්ණනාව</h3><p class="secsrc">මූලාශ්‍රය: <span style="color:var(--kv);font-weight:700">කඞ්ඛාවිතරණී අට්ඨකථා · නිදානවණ්ණනා</span></p>`;
  N.kvGroups.forEach((g, gi) => {
    h += `<h4 class="sub" id="nid-kv-${gi + 1}">2.${gi + 1} ${esc(g.h)}</h4>`;
    g.items.forEach(it => {
      const src = it.i.map(i => KV[i]), verse = it.i.length === 1 && src[0].v;
      h += `<article class="card kv" id="kv-${it.i[0] + 1}"><div class="hd"><span class="num">${rng(it.i)}</span><h6>${inline(it.t)}</h6></div><div class="bd${verse ? ' verse' : ''}">${blocks(it.s)}</div><details class="pali"><summary>කඞ්ඛාවිතරණී පාළි පාඨය<small>${rng(it.i)}</small></summary><div class="palibox${verse ? ' verse' : ''}">${src.map(x => `<p class="${x.v && !verse ? 'pv' : ''}">${paliInline(x.t).replace(/\n/g, '<br>')}</p>`).join('')}</div></details></article>`;
    });
  });
  return h + '</section>';
}

// ───────── සෙසු පිටු ─────────
const ph = (eyebrow, title, sub, body) => `<p class="eyebrow">${eyebrow}</p><h2 class="title">${title}</h2><p class="subtitle">${sub}</p><div class="placeholder">${body}</div>`;
const PAGES = {
  'bahira-nidana': () => pageBN(window.BN),
  'nidana-uddesa': () => pageNid(window.NID, window.KV_N),
  'sanghadisesa-uddesa': () => ph('භික්ඛු පාතිමොක්ඛය', 'සංඝාදිසේස උද්දේසය', 'ශික්ෂාපද 13', '<b>පසු ව එකතු වේ.</b>'),
  'parajika-uddesa': () => `<p class="eyebrow">භික්ඛු පාතිමොක්ඛය</p><h2 class="title">පාරාජික උද්දේසය</h2><p class="subtitle">පාරාජිකුද්දෙසො</p>
    <div class="rule"><div class="lab">උද්දේස පාඨය</div><div class="p">තත්‍රිමෙ චත්තාරො පාරාජිකා ධම්මා උද්දෙසං ආගච්ඡන්ති.</div><div class="s">එහි මේ පාරාජිකා ධර්ම සතර උද්දේසයට පැමිණෙත්.</div></div>
    <article class="card kv"><div class="hd"><span class="num">කඞ්ඛා</span><h6>“තත්‍රිමෙ චත්තාරො…” පද විවරණය</h6></div><div class="bd">${blocks("දැන් නිදානයට අනතුරු ව එන **“තත්‍රිමෙ චත්තාරො”** යනාදි පාරාජික කාණ්ඩය යමක් ද, එහි:\n\n- **“තත්‍ර”** යනු “පාතිමොක්ඛය උදෙසන්නෙමි” යි මෙසේ කියන ලද ඒ පාතිමොක්ඛයෙහි ය.\n- **“ඉමෙ”** යනු දැන් කිය යුතු දේ ඉදිරියට ගෙන හැර දැක්වීම යි.\n- **“චත්තාරො”** යනු ගණන් සීමාව (සතරක් බව) යි.\n- **“පාරාජිකා”** යනු මේ නම ඇත්තෝ ය.\n- **“ධම්මා”** යනු ආපත්තීහු ය.\n- **“උද්දෙසං ආගච්ඡන්ති”** යනු {{r|ඒ ඒ ආපත්තියේ ස්වරූපයෙන් ම උදෙසිය යුතු බවට පැමිණෙති}} යන්න යි. {{s|නිදානයේ මෙන් “යස්ස සියා ආපත්ති” (යමකුට ආපත්තියක් වේ නම්) යන පොදු වචනයෙන් පමණක් නොවේ.}}")}</div>${paliDetails("ඉදානි යදෙතං නිදානානන්තරං **තත්‍රිමෙ චත්තාරො**තිආදි පාරාජිකකණ්ඩං, තත්ථ **තත්‍රා**ති තස්මිං ‘‘පාතිමොක්ඛං උද්දිසිස්සාමී’’ති එවං වුත්තෙ පාතිමොක්ඛෙ. **ඉමෙ**ති ඉදානි වත්තබ්බානං අභිමුඛීකරණං. **චත්තාරො**ති ගණනපරිච්ඡෙදො. **පාරාජිකා**ති එවංනාමකා. **ධම්මා**ති ආපත්තියො. **උද්දෙසං ආගච්ඡන්තී**ති සරූපෙන උද්දිසිතබ්බතං ආගච්ඡන්ති, න නිදානෙ විය ‘‘යස්ස සියා ආපත්තී’’ති සාධාරණවචනමත්තෙන.", 'කඞ්ඛාවිතරණී පාළි පාඨය', 'පාරාජිකකණ්ඩ', false)}</article>
    <div class="list4">${NAV[1].items[1].kids.map((k, i) => `<a href="#${k.id}" class="${k.soon ? 'off' : ''}"><span class="n">${i + 1}</span><span><b>${esc(k.t.replace(/^\d+\.\s*/, ''))}</b>${k.soon ? '<br><small style="color:var(--ink2)">ළඟදී</small>' : `<br><span class="pl">${esc(k.pl)}</span>`}</span></a>`).join('')}</div>`,
  'parajika-1': () => pageRule(window.P1, window.KV_P1),
  'parajika-2': () => pageRule(window.P2, window.KV_P2),
};
for (const n of [3, 4]) PAGES['parajika-' + n] = () => ph('පාරාජික උද්දේසය', `${['', '', 'දෙවන', 'තෙවන', 'සිව්වන'][n]} පාරාජිකය`, 'ශික්ෂාපදය', '<b>පළමු පාරාජිකයේ ආකෘතිය අනුමත වූ පසු එකතු වේ.</b>');

// ───────── පටුන ─────────
const side = document.getElementById('side'), main = document.getElementById('main');
let navOpen = null, pendingToc = null;
const topOf = cur => { for (const g of NAV) for (const it of g.items) if (it.id === cur || (it.kids || []).some(k => k.id === cur)) return it.id; return null; };
function drawNav(cur) {
  const link = it => `<a href="#${it.id}" class="${it.id === cur ? 'on' : ''} ${it.soon ? 'off' : ''}">${esc(it.t)}${it.soon ? '<span class="soon">ළඟදී</span>' : ''}</a>`;
  const toc = id => `<div class="toc">${tocFor(id).map(([i, t]) => `<a href="#${id}" data-toc="${i}" data-pg="${id}">${t}</a>`).join('')}</div>`;
  const item = it => {
    const body = it.kids ? `<div class="sub">${it.kids.map(k => link(k) + (k.id === cur && tocFor(k.id) ? toc(k.id) : '')).join('')}</div>` : tocFor(it.id) ? toc(it.id) : '';
    if (!body) return link(it);
    const open = navOpen === it.id;
    return `<div class="nx${open ? ' open' : ''}"><div class="nrow">${link(it)}<button class="ntog" data-tog="${it.id}" aria-expanded="${open}" aria-label="${open ? 'හකුළන්න' : 'දිග හරින්න'}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>${open ? body : ''}</div>`;
  };
  side.innerHTML = NAV.map(g => `<div class="grp">${g.grp}</div>${g.items.map(item).join('')}`).join('');
}

let spy;
function route() {
  let id = location.hash.slice(1) || 'parajika-1';
  let anchor = null;
  if (!PAGES[id]) { anchor = id; id = 'parajika-1'; }
  if (main.dataset.page !== id) {
    navOpen = topOf(id);
    main.innerHTML = PAGES[id]();
    main.dataset.page = id;
    bindPage();
    if (!anchor) window.scrollTo(0, 0);
  }
  drawNav(id);
  document.body.classList.remove('navopen');
  if (!anchor && pendingToc) { anchor = pendingToc; pendingToc = null; }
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
let fs = +store.get('pm-fs') || 17;
const applyFs = () => document.documentElement.style.setProperty('--fs', fs + 'px');
applyFs();
document.getElementById('fsUp').addEventListener('click', () => { fs = Math.min(22, fs + 1); applyFs(); store.set('pm-fs', fs); });
document.getElementById('fsDown').addEventListener('click', () => { fs = Math.max(14, fs - 1); applyFs(); store.set('pm-fs', fs); });
const themeBtn = document.getElementById('themeBtn');
const setTheme = t => {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? '☀' : '☾';
  themeBtn.title = themeBtn.ariaLabel = t === 'dark' ? 'දිවා පෙනුම' : 'රාත්‍රී පෙනුම';
};
setTheme(store.get('pm-theme') === 'dark' ? 'dark' : 'light');
themeBtn.addEventListener('click', () => {
  const nx = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nx); store.set('pm-theme', nx);
});
document.getElementById('menuBtn').addEventListener('click', () => document.body.classList.toggle('navopen'));
document.getElementById('scrim').addEventListener('click', () => document.body.classList.remove('navopen'));

const topEl = document.querySelector('header.top');
const setTopH = () => document.documentElement.style.setProperty('--toph', topEl.offsetHeight + 'px');
setTopH(); new ResizeObserver(setTopH).observe(topEl);
route();
}
