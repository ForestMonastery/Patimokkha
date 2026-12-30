// ───────── නිවැරදි කිරීමක් යවන්න ─────────
// කියවන අයට පෙළේ වැරදි දැන්වීමට. වාර්තාව මුලින් ම උපාංගයේ සුරැකේ (pm-reports); අන්තර්ජාලය ඇති විට Google Sheet එකට යයි
// (tools/report-sheet.gs), නැති අයට එය ගොනුවක් ලෙස pen drive එකකට දමාගත හැක. app.js ට පසු පූරණය වේ.
{
const { NAV, main, store, $, esc, toast, openSet, closeSearch, SH_ICO } = window.PM;
const REPORT_URL = 'https://script.google.com/macros/s/AKfycbw7XYO7CWcSs_yKy95lpQ6OqX6FWj72_RiUIefkPEvEtM6_xh7ttg2cs8IteU-p7YYqNA/exec';  // tools/report-sheet.gs හි Web app ලිපිනය. හිස් නම් වාර්තා උපාංගයේ රැඳේ
const RP_ALL = {
  si: { t: 'නිවැරදි කිරීමක් යවන්න', pick: 'නිවැරදි කළ යුතු තැන ඔබන්න', cancel: 'අවලංගු කරන්න', gen: 'පොදු අදහසක්', what: 'නිවැරදි විය යුත්තේ කෙසේ ද?', send: 'යවන්න', sending: 'යවමින්…', sent: 'ඔබේ නිවැරදි කිරීම ලැබුණා. බොහොම ස්තුතියි.', saved: 'ඔබේ නිවැරදි කිරීම මේ උපාංගයේ සුරැකුණා.', later: 'තවම නොයැවූ නිවැරදි කිරීම් ({n})', how: 'අන්තර්ජාලය ලැබුණු විට යෙදුම විවෘත කළොත් මේවා ඉබේ ම යයි. අන්තර්ජාලය නැත්නම් ගොනුවක් ලෙස සුරැක pen drive එකකින් දෙන්න.', file: 'ගොනුවක් ලෙස සුරකින්න', share: 'ගොනුව යවන්න', del: 'මකන්න', done: 'ගොනුව සුරැකුණා.', fail: 'ගොනුව සුරැකීමට නොහැකි විය.', auto: 'සුරැකි නිවැරදි කිරීම් {n} ක් යැව්වා. ස්තුතියි.', other: 'වෙන තැනක් තෝරන්න' },
  en: { t: 'Send a correction', pick: 'Tap the place to correct', cancel: 'Cancel', gen: 'General comment', what: 'How should it be corrected?', send: 'Send', sending: 'Sending…', sent: 'Correction received. Thank you.', saved: 'Your correction is saved on this device.', later: 'Corrections not sent yet ({n})', how: 'They are sent by themselves when you open the app with internet. Without internet, save them as a file and pass it on with a pen drive.', file: 'Save as a file', share: 'Send the file', del: 'Delete', done: 'File saved.', fail: 'The file could not be saved.', auto: 'Saved corrections sent: {n}. Thank you.', other: 'Choose another place' },
  zh: { t: '提交更正', pick: '请点按需要更正的地方', cancel: '取消', gen: '一般意见', what: '应如何改正？', send: '发送', sending: '正在发送…', sent: '已收到您的更正，谢谢。', saved: '更正已保存在本设备上。', later: '尚未发送的更正（{n}）', how: '联网后打开应用，更正会自动发送。没有网络时，可保存为文件，用 U 盘转交。', file: '保存为文件', share: '发送文件', del: '删除', done: '文件已保存。', fail: '无法保存文件。', auto: '已发送保存的更正：{n}。谢谢。', other: '选择其他位置' },
  hi: { t: 'सुधार भेजें', pick: 'जहाँ सुधार चाहिए, वहाँ टैप करें', cancel: 'रद्द करें', gen: 'सामान्य टिप्पणी', what: 'सही क्या होना चाहिए?', send: 'भेजें', sending: 'भेजा जा रहा है…', sent: 'आपका सुधार मिल गया। धन्यवाद।', saved: 'आपका सुधार इस डिवाइस पर सहेजा गया।', later: 'अभी न भेजे गए सुधार ({n})', how: 'इंटरनेट के साथ ऐप खोलने पर ये अपने आप चले जाते हैं। इंटरनेट न हो तो फ़ाइल के रूप में सहेजकर पेन ड्राइव से दें।', file: 'फ़ाइल के रूप में सहेजें', share: 'फ़ाइल भेजें', del: 'मिटाएँ', done: 'फ़ाइल सहेजी गई।', fail: 'फ़ाइल सहेजी नहीं जा सकी।', auto: 'सहेजे गए सुधार भेजे गए: {n}। धन्यवाद।', other: 'दूसरी जगह चुनें' },
  vi: { t: 'Gửi đề xuất sửa', pick: 'Chạm vào chỗ cần sửa', cancel: 'Hủy', gen: 'Góp ý chung', what: 'Nên sửa lại thế nào?', send: 'Gửi', sending: 'Đang gửi…', sent: 'Đã nhận đề xuất sửa. Xin cảm ơn.', saved: 'Đề xuất sửa đã được lưu trên thiết bị này.', later: 'Đề xuất sửa chưa gửi ({n})', how: 'Chúng sẽ tự gửi khi bạn mở ứng dụng lúc có Internet. Nếu không có Internet, hãy lưu thành tệp và chuyển bằng USB.', file: 'Lưu thành tệp', share: 'Gửi tệp', del: 'Xóa', done: 'Đã lưu tệp.', fail: 'Không thể lưu tệp.', auto: 'Đã gửi các đề xuất sửa đã lưu: {n}. Xin cảm ơn.', other: 'Chọn chỗ khác' },
  ja: { t: '訂正を送る', pick: '訂正が必要な箇所をタップしてください', cancel: 'キャンセル', gen: '全般的なご意見', what: 'どう直すべきですか？', send: '送信', sending: '送信中…', sent: '訂正を受け取りました。ありがとうございます。', saved: '訂正をこの端末に保存しました。', later: '未送信の訂正（{n}）', how: 'インターネットにつながった状態でアプリを開くと自動で送信されます。つながらない場合は、ファイルに保存してUSBメモリで渡してください。', file: 'ファイルに保存', share: 'ファイルを送る', del: '削除', done: 'ファイルを保存しました。', fail: 'ファイルを保存できませんでした。', auto: '保存していた訂正を送信しました：{n}件。ありがとうございます。', other: '別の箇所を選ぶ' },
  id: { t: 'Kirim koreksi', pick: 'Ketuk bagian yang perlu dikoreksi', cancel: 'Batal', gen: 'Komentar umum', what: 'Bagaimana seharusnya?', send: 'Kirim', sending: 'Mengirim…', sent: 'Koreksi diterima. Terima kasih.', saved: 'Koreksi Anda disimpan di perangkat ini.', later: 'Koreksi yang belum terkirim ({n})', how: 'Koreksi terkirim sendiri saat Anda membuka aplikasi dengan internet. Tanpa internet, simpan sebagai file dan serahkan dengan flashdisk.', file: 'Simpan sebagai file', share: 'Kirim file', del: 'Hapus', done: 'File tersimpan.', fail: 'File tidak dapat disimpan.', auto: 'Koreksi tersimpan telah dikirim: {n}. Terima kasih.', other: 'Pilih bagian lain' },
  ru: { t: 'Отправить исправление', pick: 'Нажмите на место, которое нужно исправить', cancel: 'Отмена', gen: 'Общее замечание', what: 'Как должно быть?', send: 'Отправить', sending: 'Отправка…', sent: 'Исправление получено. Спасибо.', saved: 'Исправление сохранено на этом устройстве.', later: 'Ещё не отправленные исправления ({n})', how: 'Исправления отправятся сами, когда вы откроете приложение с интернетом. Без интернета сохраните их в файл и передайте на флешке.', file: 'Сохранить в файл', share: 'Отправить файл', del: 'Удалить', done: 'Файл сохранён.', fail: 'Не удалось сохранить файл.', auto: 'Сохранённые исправления отправлены: {n}. Спасибо.', other: 'Выбрать другое место' },
};
let RP = RP_ALL[PM.lang];

// ── සුරැකි වාර්තා ──
let rpMem = [];  // localStorage නැති browser සඳහා
const rpAll = () => { try { return JSON.parse(localStorage.getItem('pm-reports')) || []; } catch { return rpMem; } };
const rpPut = a => { rpMem = a; store.set('pm-reports', JSON.stringify(a)); rpBadge(); };
const rpDrop = ids => rpPut(rpAll().filter(r => !ids.includes(r.id)));
const rpBadge = () => { const n = rpAll().length; $('repN').textContent = n || ''; $('repN').hidden = !n; };

// ── Google Sheet එකට යැවීම ── Sheet එක ලැබුණු බව කියූ වාර්තා පමණක් උපාංගයෙන් ඉවත් වේ; එක ම වාර්තාව දෙවරක් ගියත් id එකෙන් හඳුනාගනී
let rpBusy = null;
const rpFlush = () => rpBusy || (rpBusy = (async () => {
  let n = 0;
  try {
    for (let a; REPORT_URL && navigator.onLine !== false && (a = rpAll().slice(0, 20)).length;) {
      const ac = new AbortController(), h = setTimeout(() => ac.abort(), 25000);
      let j;
      // text/plain: Apps Script හි CORS preflight එකට පිළිතුරක් නැති නිසා
      try { j = await (await fetch(REPORT_URL, { method: 'POST', body: JSON.stringify({ reports: a }), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, credentials: 'omit', signal: ac.signal })).json(); } finally { clearTimeout(h); }
      const ids = j && j.ok && Array.isArray(j.ids) ? j.ids : [];
      if (!a.some(r => ids.includes(r.id))) break;
      rpDrop(ids); n += ids.length;
    }
  } catch {}
  rpBusy = null;
  return n;
})());
const rpAuto = async () => { if (!rpAll().length || !$('repModal').hidden) return; const n = await rpFlush(); if (n && $('repModal').hidden) toast(RP.auto.replace('{n}', n)); };

// ── ගොනුව ── ඕනෑම browser එකකින් කියවිය හැකි HTML පිටුවක්; අවසානයේ ඇති PMREPORTS කොටස Sheet එකට එකවර එක් කිරීමට ය
const rpB64 = s => { let b = ''; for (const c of new TextEncoder().encode(s)) b += String.fromCharCode(c); return btoa(b); };
const rpMark = a => `PMREPORTS:${rpB64(JSON.stringify(a))}:END`;
const rpFile = a => `<!DOCTYPE html><html lang="si"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>පාතිමොක්ඛ අධ්‍යයනය — වැරදි වාර්තා</title>
<style>body{font:17px/1.6 "Noto Sans Sinhala","Iskoola Pota","Nirmala UI",sans-serif;max-width:760px;margin:0 auto;padding:20px}article{border:1px solid #ccc;border-radius:10px;padding:12px 16px;margin:14px 0}blockquote{margin:8px 0;padding:6px 12px;background:#f6f4f1;border-left:4px solid #8a3a0c}small{color:#666}</style>
<h1>වැරදි වාර්තා (${a.length})</h1>
${a.map(r => `<article><b>${esc(r.title)}</b><br><small>${esc([r.sec, r.lang, r.at.slice(0, 10), r.name].filter(Boolean).join(' · '))}</small>${r.quote ? `<blockquote>${esc(r.quote).replace(/\n/g, '<br>')}</blockquote>` : ''}<p>${esc(r.note).replace(/\n/g, '<br>')}</p></article>`).join('\n')}
<script type="text/plain">${rpMark(a)}</script></html>`;
const rpText = a => a.map(r => [r.title, r.sec, r.quote && `“${r.quote}”`, `→ ${r.note}`, r.name].filter(Boolean).join('\n')).join('\n\n') + `\n\n${rpMark(a)}`;
const rpName = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `patimokkha-waradi-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.html`; };
const rpBlob = () => new File([rpFile(rpAll())], rpName(), { type: 'text/html' });
window.pmFileDone = ok => toast(ok ? RP.done : RP.fail);
const rpSave = () => {
  const app = window.PMApp;
  if (app) return app.saveFile ? app.saveFile(rpName(), rpFile(rpAll())) : app.shareText(rpText(rpAll()));  // පැරණි Android යෙදුමේ saveFile නැත
  const f = rpBlob(), a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
};
const rpCanShare = () => { if (window.PMApp) return !!PMApp.sendFile; try { return !!navigator.canShare?.({ files: [new File(['x'], 'x.html', { type: 'text/html' })] }); } catch { return false; } };
const rpShare = () => window.PMApp ? PMApp.sendFile(rpName(), rpFile(rpAll())) : navigator.share({ files: [rpBlob()] }).catch(() => {});

// ── වැරැද්ද ඇති තැන ──
const RP_BLOCK = 'p,li,td,th,h2,h3,h4,h5,h6,blockquote,.palibox,.saj-l,summary';
const rpClean = (s, n = 700) => s.replace(/\s+/g, ' ').trim().slice(0, n);
const rpTextOf = (el, n) => {
  const c = el.cloneNode(true);
  c.querySelectorAll('details,button.stmode,.saj-c,.n').forEach(x => x.remove());
  c.querySelectorAll('br,p,li,div,td,.saj-n,.saj-p,.saj-s').forEach(x => x.after(' '));
  return rpClean(c.textContent, n);
};
const rpNav = id => { for (const g of NAV) for (const it of g.items) { if (it.id === id) return id.startsWith('sajjhayana-') ? `${g.grp} › ${it.t}` : it.t; const k = (it.kids || []).find(k => k.id === id); if (k) return `${it.t} › ${k.t}`; } return id; };
// title: පිටුවේ නම සිංහලෙන් (Sheet එක කියවන්නේ සිංහලෙන්); h: කවුළුවේ පෙන්වන, කියවන භාෂාවෙන් වූ නම
const rpPlace = (el, quote) => {
  const page = main.dataset.page, o = { page, title: page === 'home' ? 'මුල් පිටුව' : rpNav(page), h: rpClean(main.querySelector('h2')?.textContent || ''), sec: '', anchor: '', quote: quote || '' };
  if (!el) return o;
  const before = [...main.querySelectorAll('h3.sec,h4.sub,.card h6')].filter(h => h === el || h.contains(el) || h.compareDocumentPosition(el) & 4);
  const last = (s, from) => { const a = before.filter(h => h.matches(s)), h = a[a.length - 1]; return h && (!from || from.compareDocumentPosition(h) & 4) ? h : null; };
  const h3 = last('h3.sec'), h4 = last('h4.sub', h3), card = el.closest('.card')?.querySelector('h6'), row = el.closest('tr')?.cells[0];
  const tab = el.closest('section.tab'), tb = tab && main.querySelector(`.tabbtn[data-t="${tab.dataset.tab}"]`);
  const head = h => h && h !== el ? rpTextOf(h) : '';
  const parts = [tb && rpClean((tb.querySelector('.tl') || tb).textContent), head(h3), head(h4), card && head(card), row && row !== el && row.textContent.length < 40 && rpTextOf(row), el.closest('.palibox') && 'පාළි පාඨය'].filter(Boolean);
  o.sec = [...new Set(parts)].join(' › ').slice(0, 300);
  o.anchor = (el.closest('.card')?.id) || (h4 || h3)?.id || '';
  return o;
};
// දැනට තිරයේ පෙනෙන පෙළ: තිරය මැද කොටසින් පටන් ගෙන දෙපසට, Sheet එකේ සීමාව (අකුරු 800) දක්වා
const RP_MAX = 780, RP_LEAF = 'p,li,td,h2,h3,h4,h5,h6,blockquote,.palibox,.saj-l';
const rpScreen = () => {
  const tabs = main.querySelector('.tabs')?.getBoundingClientRect(), bar = main.querySelector('.saj-bar'), hd = document.querySelector('header.top').getBoundingClientRect().bottom;
  const top = tabs && tabs.top <= hd + 2 ? tabs.bottom : hd, end = bar ? Math.min(innerHeight, bar.getBoundingClientRect().top) : innerHeight;
  const shown = x => !x.closest('details:not([open])') && x.getClientRects().length > 0;
  const a = [];
  for (const el of main.querySelectorAll(RP_LEAF)) {
    if (el.matches('.no,.secsrc,.eyebrow') || !shown(el) || [...el.querySelectorAll(RP_LEAF)].some(shown)) continue;
    const b = el.getBoundingClientRect(), from = Math.max(b.top, top), to = Math.min(b.bottom, end);
    if (to - from < Math.min(20, b.height * 0.6)) continue;
    let t = rpTextOf(el, 1e5); if (!t) continue;
    if (t.length > RP_MAX) { const i = Math.max(0, Math.floor(t.length * (from - b.top) / b.height) - 40); t = (i ? '…' : '') + t.slice(i, i + RP_MAX - 2); }
    a.push({ el, t, d: Math.max(0, from - (top + end) / 2, (top + end) / 2 - to) });
  }
  if (!a.length) return rpPlace(null);
  const mid = a.reduce((m, x, i) => x.d < a[m].d ? i : m, 0);
  let i = mid, j = mid, n = a[mid].t.length;
  for (let go = true; go;) {
    go = false;
    if (i > 0 && n + a[i - 1].t.length < RP_MAX) { n += a[--i].t.length + 1; go = true; }
    if (j < a.length - 1 && n + a[j + 1].t.length < RP_MAX) { n += a[++j].t.length + 1; go = true; }
  }
  return rpPlace(a[mid].el, a.slice(i, j + 1).map(x => x.t).join('\n'));
};
let rpSel = null;  // phone එකේ බොත්තම ඔබන විට තේරීම නැති වන නිසා කලින් ම මතක තබාගනී
document.addEventListener('selectionchange', () => {
  const s = getSelection(), t = rpClean(String(s)), n = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement);
  if (t.length > 1 && n && main.contains(n)) rpSel = { el: n.closest(RP_BLOCK) || n, t, page: main.dataset.page };
  else if (rpSel && !t) rpSel.gone = rpSel.gone || Date.now();
});
const rpPick = on => { document.body.classList.toggle('rp-pick', on); $('repBar').hidden = !on; if (on) { rpClose(); document.body.classList.remove('navopen'); closeSearch(); $('repStop').focus({ preventScroll: true }); } };
main.addEventListener('click', e => {
  if (!document.body.classList.contains('rp-pick')) return;
  if (e.target.closest('summary,.tabbtn,.stmode')) return;  // වෙනත් කොටසක් විවෘත කර එහි තැනක් තේරිය හැක
  e.preventDefault(); e.stopPropagation();
  const el = e.target.closest(RP_BLOCK) || (e.target !== main && e.target.textContent.trim().length < 700 ? e.target : null);
  if (!el || !rpTextOf(el)) return;
  rpPick(false); rpOpen(rpPlace(el, rpTextOf(el)));
}, true);
const rpStart = () => {
  const s = getSelection(), live = rpClean(String(s)).length > 1;
  if (rpSel && rpSel.page === main.dataset.page && (live || Date.now() - rpSel.gone < 700)) { const { el, t } = rpSel; rpSel = null; s.removeAllRanges(); return rpOpen(rpPlace(el, t)); }
  rpOpen(main.dataset.page === 'home' ? null : rpScreen());
};

// ── කවුළුව ──
let rpAt = null, rpDraft = '';
const rpListHTML = () => {
  const a = rpAll(); if (!a.length) return '';
  return `<section class="sh-off rp-later"><h4>${esc(RP.later.replace('{n}', a.length))}</h4><p>${esc(RP.how)}</p>
    <ul>${a.map(r => `<li><span><b>${esc(r.h)}</b>${esc(r.note.slice(0, 140))}</span><button type="button" data-del="${esc(r.id)}" aria-label="${esc(RP.del)}" title="${esc(RP.del)}">✕</button></li>`).join('')}</ul>
    <button type="button" class="btn-pri" id="repSave">${esc(RP.file)}</button>${rpCanShare() ? `<button type="button" class="btn-sec" id="repShare">${esc(RP.share)}</button>` : ''}</section>`;
};
const rpBindList = () => {
  $('repSave')?.addEventListener('click', rpSave); $('repShare')?.addEventListener('click', rpShare);
  $('repList').querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => { rpDrop([b.dataset.del]); rpList(); }));
};
const rpList = () => { $('repList').innerHTML = rpListHTML(); rpBindList(); };
const rpOpen = at => {
  rpAt = at || rpPlace(null);
  openSet(false); document.body.classList.remove('navopen');
  $('repBody').innerHTML = `<form id="repForm">
    <div class="rp-at"><b>${esc(rpAt.h)}</b>${rpAt.sec ? `<small>${esc(rpAt.sec)}</small>` : ''}${rpAt.quote ? `<q>${esc(rpAt.quote)}</q>` : `<small>${esc(RP.gen)}</small>`}</div>
    ${main.dataset.page === 'home' ? '' : `<button type="button" class="rp-other" id="repOther"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/></g></svg>${esc(RP.other)}</button>`}
    <label for="repNote">${esc(RP.what)}</label><textarea id="repNote" rows="4" maxlength="3000" required>${esc(rpDraft)}</textarea>
    <button class="btn-pri" id="repSend">${esc(RP.send)}</button></form><div id="repList"></div>`;
  rpList();
  $('repOther')?.addEventListener('click', () => rpPick(true));
  $('repNote').addEventListener('input', e => { rpDraft = e.target.value; e.target.setCustomValidity(''); });
  $('repForm').addEventListener('submit', rpSubmit);
  $('repModal').hidden = false; document.body.classList.add('rp-on'); $('repNote').focus({ preventScroll: true });
};
const rpSubmit = async e => {
  e.preventDefault();
  const note = $('repNote').value.trim();
  if (!note) { $('repNote').value = ''; $('repNote').reportValidity(); return; }
  const id = window.crypto?.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  rpPut([...rpAll(), { id, at: new Date().toISOString(), ...rpAt, lang: PM.lang, note, name: '', ver: ($('updStatus').textContent.match(/\b[0-9a-f]{8}\b/) || [''])[0] }]);
  rpDraft = '';
  const b = $('repSend'); b.disabled = true; b.textContent = RP.sending;
  await rpBusy; await rpFlush();
  const ok = !rpAll().some(r => r.id === id);
  if ($('repModal').hidden) return toast(ok ? RP.sent : RP.saved);
  if (ok && !rpAll().length) { rpClose(); return toast(RP.sent); }
  $('repBody').innerHTML = `<p class="rp-ok" role="status">${SH_ICO.ok}<span>${esc(ok ? RP.sent : RP.saved)}</span></p><div id="repList"></div>`; rpList();
};
const rpClose = () => { if (!$('repModal').hidden) { $('repModal').hidden = true; document.body.classList.remove('rp-on'); $('repBtn').focus({ preventScroll: true }); } };

const rpLabels = () => {
  RP = RP_ALL[PM.lang];
  $('repTitle').textContent = $('repLbl').textContent = $('repItemT').textContent = $('repBtn').title = RP.t;
  $('repBtn').setAttribute('aria-label', RP.t);
  $('repBarT').textContent = RP.pick; $('repStop').textContent = RP.cancel;
};
rpLabels(); new MutationObserver(rpLabels).observe(document.documentElement, { attributeFilter: ['lang'] });
$('repBtn').addEventListener('pointerdown', e => e.preventDefault());  // තේරූ පෙළ රැකගැනීමට
$('repBtn').addEventListener('click', rpStart);
$('repItem').addEventListener('click', rpStart);
$('repStop').addEventListener('click', () => rpPick(false));
$('repClose').addEventListener('click', rpClose);
$('repModal').addEventListener('click', e => { if (e.target.id === 'repModal') rpClose(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { rpPick(false); rpClose(); } });
const rpFab = () => { $('repBtn').hidden = main.dataset.page === 'home'; $('repBtn').classList.toggle('up', !!main.querySelector('.saj-bar')); };
addEventListener('hashchange', () => { rpPick(false); rpClose(); rpFab(); });
addEventListener('scroll', () => $('repBtn').classList.toggle('mini', scrollY > 200), { passive: true });
addEventListener('online', rpAuto);
document.addEventListener('visibilitychange', () => { if (!document.hidden) rpAuto(); });
rpFab(); rpBadge(); setTimeout(rpAuto, 3000);
}
