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
        # හඬ ගොනු විශාල බැවින් offline cache හා ZIP වලට එකතු නොවේ; අන්තර්ජාලයෙන් වාදනය වේ
        if rel in SKIP or rel.startswith(('tools/', 'audio/')) or f.startswith('.'): continue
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
