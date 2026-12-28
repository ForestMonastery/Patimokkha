#!/usr/bin/env python3
"""Rebuild site/fonts/noto-sans-jp-ui.woff2: Noto Sans JP cut down to the Japanese
characters that site/app.js uses (the LX.ja and UD_X.ja blocks and the 日本語 button), weights 400–700.
Run it after changing Japanese UI text. Needs network access and `pip install fonttools brotli`.
    python3 tools/jp-font.py site
"""
import re, sys, urllib.parse, urllib.request, io
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

site = sys.argv[1] if len(sys.argv) > 1 else 'site'
js = open(f'{site}/app.js', encoding='utf-8').read()
lx = js.index('  ja: {', js.index('const LX'))
ud = js.index('  ja: {', js.index('const UD_X'))
block = js[lx:js.index('  id: {', lx)] + js[ud:js.index('\n  }', ud)]
chars = ''.join(sorted({c for c in block + '日本語' if ord(c) >= 0x2E80}))
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA})).read()
css = get('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400..700&text=' + urllib.parse.quote(chars)).decode()
font = TTFont(io.BytesIO(get(re.search(r'url\((https://[^)]+)\)', css).group(1))))
font = instancer.instantiateVariableFont(font, {'wght': (400, 700)})
font.flavor = 'woff2'
font.save(f'{site}/fonts/noto-sans-jp-ui.woff2')
print(len(chars), 'characters')
