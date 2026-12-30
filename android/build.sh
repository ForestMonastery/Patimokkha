#!/bin/bash
# Builds and signs site/share/patimokkha.apk (the site in Sinhala with the recitations, in a small Android app)
# and site/share/packs/<versionCode>/<lang>.pack (the other languages). Keep the pack folders of older builds:
# phones with an older app download from them.
#   apt-get install -y openjdk-21-jdk-headless aapt apksigner zipalign dalvik-exchange libandroid-23-java
#   KEYSTORE=/path/patimokkha.keystore KEYPASS=... android/build.sh <versionCode> [--debuggable]
# Always sign with the same key and raise versionCode, or phones refuse the new file as an update.
set -euo pipefail
cd "$(dirname "$0")/.."
VC=${1:?versionCode}; DBG=${2:+--debug-mode}
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
[ -f "$JAR" ] || JAR=$(dpkg -L libandroid-23-java | grep 'android.*\.jar$' | head -1)
# 1. the site, without what is only for downloading
mkdir -p "$W/assets/site" "$W/gen" "$W/cls" "$W/stub"
cp -r site/. "$W/assets/site/"
rm -rf "$W/assets/site/share" "$W"/assets/site/*.zip "$W/assets/site/.nojekyll" "$W/assets/site/version.json"
python3 tools/build.py "$W/assets/site"; rm -f "$W"/assets/site/*.zip
# language packs: ZIPs whose sha256 is inside the signed app
V=${PACKS:-site/share/packs}/$VC; mkdir -p "$V"
python3 - "$W/assets" "$V" "$VC" <<'PY'
import sys, os, re, json, zipfile, hashlib
assets, out, build = sys.argv[1:]
site, packs = assets + '/site', {}
for l in ['en', 'zh', 'hi', 'vi', 'ja', 'id', 'ru']:
    p = f'{out}/{l}.pack'
    with zipfile.ZipFile(p, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for f in sorted(os.listdir(site + '/data')):
            if f.endswith(f'-{l}.js'):
                z.writestr(zipfile.ZipInfo('data/' + f, (1980, 1, 1, 0, 0, 0)), open(f'{site}/data/{f}', 'rb').read(), zipfile.ZIP_DEFLATED, 9)
                os.remove(f'{site}/data/{f}')
    packs[l] = hashlib.sha256(open(p, 'rb').read()).hexdigest()
json.dump({'build': int(build), 'packs': packs}, open(assets + '/packs.json', 'w'))
PY
# 2. app
cp android/AndroidManifest.xml "$W/"
[ -z "$DBG" ] || sed -i 's/android:allowBackup="true"/& android:usesCleartextTraffic="true"/' "$W/AndroidManifest.xml"  # the test serves packs from localhost
aapt package -f -m $DBG -J "$W/gen" -M "$W/AndroidManifest.xml" -S android/res -A "$W/assets" -I "$JAR" \
  --min-sdk-version 24 --target-sdk-version 35 --version-code "$VC" --version-name "1.$VC" -0 arsc -0 mp3 -0 woff2 -F "$W/a.apk"
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath "$JAR" -d "$W/stub" $(find android/stubs -name '*.java')
javac -nowarn -Xlint:-options -source 8 -target 8 -encoding UTF-8 -bootclasspath "$JAR" -cp "$W/stub" -d "$W/cls" $(find android/src "$W/gen" -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output="$W/classes.dex" "$W/cls"
(cd "$W" && aapt add a.apk classes.dex >/dev/null)
zipalign -f -p 4 "$W/a.apk" "$W/b.apk"
mkdir -p site/share
apksigner sign --ks "$KEYSTORE" --ks-pass env:KEYPASS --out "$W/out.apk" "$W/b.apk"
apksigner verify --verbose "$W/out.apk" | head -6
OUT=${OUT:-site/share/patimokkha.apk}
mv "$W/out.apk" "$OUT"
[ "$OUT" = site/share/patimokkha.apk ] && sed -i "s/APK_MB = [0-9]*/APK_MB = $(( ($(stat -c%s "$OUT") + 1100000 + 500000) / 1000000 ))/" site/app.js
ls -l "$OUT"
