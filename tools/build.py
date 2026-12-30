#!/usr/bin/env python3
"""version.json (ගොනු hash) හා offline ZIP සාදයි.
භාවිතය: python3 tools/build.py <site-folder>"""
import hashlib, json, os, sys, time, zipfile
root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
SKIP = {'version.json', 'sw.js', 'kv-study-offline.zip', '.nojekyll'}
SKIP |= {f'kv-study-offline-{l}.zip' for l in ['en','zh','hi','vi','ja','id','ru']}
files = {}
for d, _, fs in os.walk(root):
    if '/tools' in d[len(root):] or '/.git' in d[len(root):]: continue
    for f in sorted(fs):
        rel = os.path.relpath(os.path.join(d, f), root).replace(os.sep, '/')
        # share/: link පෙරදසුන් රූපය සහ Android යෙදුම (බෙදාගැනීමට පමණි)
        # හඬ ගොනු විශාල බැවින් offline cache හා ZIP වලට එකතු නොවේ; අන්තර්ජාලයෙන් වාදනය වේ
        if rel in SKIP or rel.startswith(('tools/', 'audio/', 'share/')) or f.startswith('.'): continue
        files[rel] = hashlib.sha256(open(os.path.join(d, f), 'rb').read()).hexdigest()[:12]
files = dict(sorted(files.items()))
v = hashlib.sha256(json.dumps(files).encode()).hexdigest()[:8]
json.dump({'v': v, 't': int(time.time() * 1000), 'files': files}, open(os.path.join(root, 'version.json'), 'w'), ensure_ascii=False, indent=1)
import re
FONT_LANG = {'fonts/noto-sans-jp-ui.woff2': 'ja', 'fonts/noto-sans-cyrillic.woff2': 'ru', 'fonts/noto-sans-devanagari.woff2': 'hi'}
def wanted(rel, lang):
    m = re.match(r'^data/.*-(en|zh|hi|vi|ja|id|ru)\.js$', rel)
    return m.group(1) == lang if m else (rel not in FONT_LANG or FONT_LANG[rel] == lang)
# සිංහල (පෙරනිමි) සහ සෑම භාෂාවකටම වෙන වෙනම ZIP — තෝරාගත් භාෂාවේ ගොනු පමණක්
for lang in ['si', 'en', 'zh', 'hi', 'vi', 'ja', 'id', 'ru']:
    name = 'kv-study-offline.zip' if lang == 'si' else f'kv-study-offline-{lang}.zip'
    with zipfile.ZipFile(os.path.join(root, name), 'w', zipfile.ZIP_DEFLATED) as z:
        for rel in files:
            if rel == 'manifest.json' or not wanted(rel, lang): continue
            z.write(os.path.join(root, rel), 'patimokkha/' + rel)
print('version', v, len(files), 'files')

# Android යෙදුම: මූලික ගොනුවට (සිංහල) එක් භාෂාවක පරිවර්තන එකතු කර භාෂාවකට එක් ගොනුවක්. මේ කොටස අත්සනට අයත් නැති
# "APK Signing Block" හි තබන නිසා key එක අවශ්‍ය නැත; යෙදුම එය තමාගේ packs.json (අත්සන් කළ) සමඟ සසඳයි. android/ බලන්න
import struct
def with_packs(apk, packs):
    b = open(apk, 'rb').read(); e = b.rindex(b'PK\5\6'); cd = struct.unpack_from('<I', b, e + 16)[0]
    assert b[cd - 16:cd] == b'APK Sig Block 42'
    size = struct.unpack_from('<Q', b, cd - 24)[0]; start = cd - size - 8; pos, pairs = start + 8, b''
    while pos < cd - 24:
        n, i = struct.unpack_from('<QI', b, pos)
        if i != 0x42726577: pairs += b[pos:pos + 8 + n]  # padding
        pos += 8 + n
    for lang, data in packs: pairs += struct.pack('<QI', len(data) + 4, 0x504D0000 | ord(lang[0]) << 8 | ord(lang[1])) + data
    pad = -(len(pairs) + 32 + 12) % 4096
    pairs += struct.pack('<QI', pad + 4, 0x42726577) + bytes(pad)
    n = struct.pack('<Q', len(pairs) + 24); block = n + pairs + n + b'APK Sig Block 42'
    return b[:start] + block + b[cd:e + 16] + struct.pack('<I', start + len(block)) + b[e + 20:]
base = os.path.join(root, 'share/patimokkha.apk')
if os.path.exists(base):
    build = json.loads(zipfile.ZipFile(base).read('assets/packs.json'))['build']
    for lang in ['en', 'zh', 'hi', 'vi', 'ja', 'id', 'ru']:
        pack = open(os.path.join(root, f'share/packs/{build}/{lang}.pack'), 'rb').read()
        open(os.path.join(root, f'share/patimokkha-{lang}.apk'), 'wb').write(with_packs(base, [(lang, pack)]))
