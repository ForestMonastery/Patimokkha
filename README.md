# පාතිමොක්ඛ අධ්‍යයනය

කඞ්ඛාවිතරණී අට්ඨකථාව ඇසුරෙන් භික්ඛු පාතිමොක්ඛය සිංහලෙන් ඉගෙනීමට සැකසූ වෙබ් යෙදුම.

- අඩවිය: https://forestmonastery.github.io/Patimokkha/
- ගොනු: `site/` (build පියවරක් නැති static HTML/CSS/JS)
- `main` වෙත push කළ විට GitHub Actions මගින් `site/` ෆෝල්ඩරය GitHub Pages වෙත deploy වේ.
- එක් එක් මාතෘකාව `site/data/` යටතේ වෙනම ගොනුවකි. Deploy වන විට `tools/build.py` මගින් `version.json` (ගොනු hash) හා `kv-study-offline.zip` සාදයි. ස්ථාපනය කළ යෙදුම් online වූ විට වෙනස් වූ ගොනු පමණක් බාගනී.
- පෙර React යෙදුම `react-app-archive` branch එකේ ඇත.
