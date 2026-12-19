#!/usr/bin/env python3
"""version.json (ගොනු hash) හා offline ZIP සාදයි.
භාවිතය: python3 tools/build.py <site-folder>"""
import hashlib, json, os, sys, time, zipfile
root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
SKIP = {'version.json', 'sw.js', 'kv-study-offline.zip', '.nojekyll'}
files = {}
for d, _, fs in os.walk(root):
    if '/tools' in d[len(root):] or '/.git' in d[len(root):]: continue
    for f in sorted(fs):
        rel = os.path.relpath(os.path.join(d, f), root).replace(os.sep, '/')
        if rel in SKIP or rel.startswith('tools/') or f.startswith('.'): continue
        files[rel] = hashlib.sha256(open(os.path.join(d, f), 'rb').read()).hexdigest()[:12]
files = dict(sorted(files.items()))
v = hashlib.sha256(json.dumps(files).encode()).hexdigest()[:8]
json.dump({'v': v, 't': int(time.time() * 1000), 'files': files}, open(os.path.join(root, 'version.json'), 'w'), ensure_ascii=False, indent=1)
with zipfile.ZipFile(os.path.join(root, 'kv-study-offline.zip'), 'w', zipfile.ZIP_DEFLATED) as z:
    for rel in files:
        if rel == 'manifest.json': continue
        z.write(os.path.join(root, rel), 'patimokkha/' + rel)
print('version', v, len(files), 'files')
