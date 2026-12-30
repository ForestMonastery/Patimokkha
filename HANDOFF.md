# Pātimokkha Study App — Handoff (2026-12-20)

Read this first in any new chat that continues the work. It covers what has been done, where everything lives, how the data is structured, the content rules agreed with the user (NS), and the build and deploy steps.

---

## 1. What the app is

The app is a static, offline-capable (PWA) **Sinhala study app for the Bhikkhu Pātimokkha**, based on the **Kaṅkhāvitaraṇī (KV)**. It also draws on the **Pārājikapāḷi (mūla)** and the **Samantapāsādikā (Sp)**.

| Item | Where |
|---|---|
| GitHub repo | `ForestMonastery/Patimokkha` (branch `main`). The app is in `site/`. `tools/build.py` builds `version.json` and the offline zip. |
| Live site | https://forestmonastery.github.io/Patimokkha/ (GitHub Pages, deployed from `.github/workflows/deploy.yml` on push) |
| Claude artifact | https://claude.ai/artifact/P27f4JWFJNsry1zZXYEavB (slug `b250e573-490b-4901-bd5a-124074da41e8`; last version `1797737174-90a2`) |
| Project-files copy | `/mnt/project-files/patimokkha-app/web/` (mirror of `site/`) |
| Build scripts (Python) | `/mnt/project-files/patimokkha-app/pipeline/p3/`, `pipeline/p4/` (see §6) |
| Last commit | `fa31e40` |

### Done so far
- Home page, search (Sinhala and English letters), settings (font size, theme), Sinhala/English **UI labels** (only labels; the content is Sinhala), and an offline zip.
- **Bāhira nidāna** (Sp introduction) and the **Nidāna uddesa**.
- **Pārājika uddesa: complete (4 / 4).**
  - P1 Methunadhamma, P2 Adinnādāna, P3 Manussaviggaha, P4 Uttarimanussadhamma.
  - The uddesa page has the opening text (“තත්‍රිමෙ චත්තාරො…”), a KV card, the list of the four rules, and the closing section: “උද්දිට්ඨා ඛො ආයස්මන්තො…”, with a Sinhala translation, a KV card (the 24 pārājikas, saṃvāsa, kacci), and an Sp card (abhabba persons, anuloma-pārājikas).
  - The KV closing passage is also P4’s KV § 3.
  - English of the uddesa page: `data/pu-end-en.js` (`window.PU_END_EN`, `ud` = opening, the rest = closing), added 2026-12-26. With it no page shows Sinhala text in English. HI, ZH, JA, RU, ID and VI are all in `data/pu-end-tr.js` (`window.PU_END_HI` …, with `ui` for the labels); their KV closing card is read from `P4_XX.kvGroups[2].items[0]`, so edit it there. Button hints use `data-i18n-label` and `data-i18n-title`.

### Saṅghādisesa (in progress, 1 / 13)
- Uddesa page `sanghadisesa-uddesa`: opening text “ඉමෙ ඛො පනායස්මන්තො තෙරස…”, a KV card and the list of the 13 rules. The closing section (“උද්දිට්ඨා ඛො… නව පඨමාපත්තිකා…”, parivāsa / mānatta) is added after rule 13.
- **SD1 Sukkavissaṭṭhi** done: `data/sanghadisesa1.js` (`window.S1`, `key: 'S1'`) and `data/kv-s1-pali.js` (`window.KV_S1`). Sinhala only so far (EN/ZH/HI fall back to Sinhala).
- **SD2 Kāyasaṃsagga** done (same shape): `data/sanghadisesa2.js` (`window.S2`), `data/kv-s2-pali.js` (`window.KV_S2`); short story in `story-short.js`; pipeline in `pipeline/s2/b/` (`build.py` reuses the last 8 of the 17 aspects from SD1's built file). Sp digressions on what a monk may not touch (anāmāsa, Sp ¶49–57) were left out on purpose, following NS's trimming of SD1.
- **SD3 Duṭṭhullavācā** done: `data/sanghadisesa3.js` (`window.S3`), `data/kv-s3-pali.js` (`window.KV_S3`); short story in `story-short.js`; pipeline in `pipeline/s3/b/`. Pada table holds only the real padabhājanīya (11 rows); the āpatti matrix (286–287) sits in a leading vinita group as ක–ඞ points. Sp cards only where they add a ruling (no disputes). Samuṭṭhāna differs from SD1/SD2 (tisamuṭṭhāna; kāya+vacī kamma), so its s17 entries are written afresh.
- **SD4 Attakāmapāricariya** done: `data/sanghadisesa4.js` (`window.S4`), `data/kv-s4-pali.js` (`window.KV_S4`); short story in `story-short.js`; pipeline in `pipeline/s4/b/`. One Sp card only (methuna-linked wording). 7 vinītavatthu in one table. Samuṭṭhāna as SD3.
- **SD5 Sañcaritta** done: `data/sanghadisesa5.js` (`window.S5`), `data/kv-s5-pali.js` (`window.KV_S5`); two stories (root rule + anupaññatti "antamaso taṅkhaṇikāyapi"); pada = 9 real rows incl. the ten women / ten wives definitions; the long cakka matrix (305–340) is summarised as ක–ඞ in a leading vinita group; 4 Sp cards (only rulings: the three steps, āpatti irrespective of wifehood / visaṅketa, counting, anāpatti). Samuṭṭhāna is the six-fold one (differs from SD1–4); pipeline in `pipeline/s5/b/`.
- **SD6 Kuṭikāra** done: `data/sanghadisesa6.js` (`window.S6`), `data/kv-s6-pali.js` (`window.KV_S6`); one story (5 stages); pada = 10 rows; vinita = 2 groups (vatthudesanā kamma procedure; Pāḷi āpatti points ක–ඡ, no extra front group); 3 pada Sp cards + 2 vinita Sp cards (rulings only). Aṅgas six or seven; samuṭṭhāna six-fold; pipeline in `pipeline/s6/b/`.
- **SD7 Vihārakāra** done: `data/sanghadisesa7.js` (`window.S7`), `data/kv-s7-pali.js` (`window.KV_S7`); one story (3 stages, Channa and the cetiya tree); pada = 10 rows; vinita = 2 groups (vatthudesanā procedure; Pāḷi āpatti points ක–ඡ); no Sp cards (KV + mūla suffice); pipeline in `pipeline/s7/b/`.
- **SD8 Duṭṭhadosa** done: `data/sanghadisesa8.js` (`window.S8`), `data/kv-s8-pali.js` (`window.KV_S8`); one story (5 stages: Dabba, Mettiya-Bhūmajaka, Mettiyā bhikkhunī); pada = 14 real rows; vinita = 1 group (āpatti points ක–ඝ incl. the 389 table); 3 pada Sp cards (parisaṅkita kinds, when the accusation reaches its end, other intentions); sādhāraṇa, sāṇattika, five aṅgas, three-fold samuṭṭhāna per Sp; pipeline in `pipeline/s8/b/`.
- **SD9 Dutiyaduṭṭhadosa** done: `data/sanghadisesa9.js` (`window.S9`), `data/kv-s9-pali.js`; one story (3 stages, the goat); pada = 20 rows incl. the ten lesas; vinita = 1 group (aññabhāgiya/tabbhāgiya adhikaraṇa, the ten lesas, āpattilesa, anāpatti) + 1 Sp card; aṅgas = SD8's five plus the lesa; pipeline in `pipeline/s9/b/`.
- **SD10 Saṅghabheda** done: `sanghadisesa10.js` (`window.S10`), `kv-s10-pali.js`; one story (3 stages); pada = 7 rows; vinita = 1 group (how to speak to him, the ñatti-catuttha samanubhāsana, āpatti counting, saññā table, anāpatti) + 1 Sp card; four aṅgas, anāṇattika; pipeline in `pipeline/s10/b/`. SD11–13 reuse the same samanubhāsana structure.
- **SD11 භෙදානුවත්තක** — 2 stages, 7 pada rows, 1 vinita group, KV 2 items, s17 (10 aspects). Unpushed until NS approves.
- **SD12 දුබ්බච** — 2 stages, 7 pada rows, 1 vinita group, KV 2 items, s17 (10 aspects). Unpushed until NS approves.
- **SD13 කුලදූසක** — 3 stages, 11 pada rows, 2 vinita groups (+5 Sp cards), KV 2 items, s17 (10 aspects). Unpushed until NS approves. SD8–13 all unpushed.
- Rules 2–13 are in NAV with `soon: true`.

### Aniyata: complete (2 / 2), Sinhala and English (added 2026-12-23)
- Data: `data/aniyata1.js`, `aniyata2.js` (`window.A1`, `A2`, `key: 'A1'`…), `kv-a1-pali.js`, `kv-a2-pali.js`, English `aniyata1-en.js`, `aniyata2-en.js`; opening and closing of the uddesa in `an-end.js` / `an-end-en.js` (`window.AN_END`, `AN_END_EN`), shown by `pageAnUddesa()` (`#aniyata-uddesa`).
- Sinhala and Pāḷi: `pipeline/an/` (`h.py` cuts the three sources by line range, `a1.py`, `a2.py` hold the text, `python3 build.py <site/data>` writes the data files and the short stories). English: `pipeline/en/an/` (`a1.txt`, `a2.txt`, `python3 mk.py N <site/data>`, `python3 end.py <site/data>`, `node cmp.js N` checks shape, terms and offence counts). Edit the sources and rebuild; do not edit the built files.
- No vinītavatthu exist, so section 3 is “ඇවැත් විනිශ්චය” (the sets of four 446–451, 455–457). A `vinita` group may now carry `p`, its mūla Pāḷi, shown as a collapsible box.
- Readings to keep: *raho* means private to the eye only, although the Pāḷi also names the ear (KV, Sp); the bhikkhu is dealt with only according to what he admits; *nisajjāya kāretabbo* = by the pācittiya for sitting (Sp). A2 feeling: KV only says “as in adinnādāna”, Sp says two feelings; the page states both.
- `GRP` and `KEYL` in app.js hold the rule groups (P, S, A); add the next group (Nissaggiya) there. `vvTitle()` is now worked out from the Sinhala data, so the English heading of section 3 is right for SD6–13 too.
- The user plans an **English translation** and will give a separate prompt for it.

- uttarāsaṅga (NS, 2026-12-25): Sinhala “තනිපට සිවුර”, never “උතුරු සළුව” (it is a robe, not a cloth); English “upper robe”, zh/ja 上衣, hi ऊपरी चीवर, ru верхнее одеяние, id jubah atas, vi thượng y.
- Stories (NS, 2026-12-25, every language): no step numbers. The full story shows only the step title and paragraphs, the short story only paragraphs (`.st-short>ol` hides the list numbers that are still in the data).

### Nissaggiya Pācittiya (30/30), Sinhala and English (Sinhala 2026-12-24, English 2026-12-25)
- **NP1 Kathina** done: `data/nissaggiya1.js` (`window.N1`, `key: 'N1'`), `data/kv-n1-pali.js` (`window.KV_N1`); two stories (Chabbaggiya; Ānanda's extra robe, anupaññatti "dasāhaparamaṃ"); pada = 6 rows; section 3 is "ඇවැත් විනිශ්චය" (no vinītavatthu): forfeiture 463–467, offence table 468, anāpatti 469, not returning the robe 470. KV = 6 paragraphs.
- **NP2–NP10** done in Sinhala, one file pair per rule (`nissaggiyaN.js`, `kv-nN-pali.js`), short and full story (the menus of the languages without a translation leave them out, and the home page counts only the rules translated into the chosen language):
  - NP2 Udosita: 2 stories; the 15 places 477–494, table 495, anāpatti 496.
  - NP3 Akālacīvara: 1 story in two steps (allowance, then the rule); days table in section 3; KV 9 paragraphs + 1 (eight mātikā of robe arising, 15 sīmās).
  - NP4 Purāṇacīvara, NP5 Cīvarapaṭiggahaṇa (anupaññatti "aññatra pārivattakā"), NP6 Aññātakaviññatti (anupaññatti "aññatra samayā"), NP7 Tatuttari, NP8 and NP9 Upakkhaṭa. NP9 has no Sp card (Sp says the same as KV) and takes its 17 points from NP8, as the KV says "sesaṃ sabbaṃ purimasadisameva".
  - NP10 Rāja: reminders and standing (3/6, one reminder = two standings); section 3 has an extra group for the Sp ruling on the ten kappiyakārakas and on accepting money, reservoirs, fields, workers and animals.
- **NP11–NP30** done in Sinhala in the same way (all 30 rules are now in Sinhala and English). Notes:
  - NP14 and NP21, NP22, NP28, NP29 have more than one story. NP22, NP23, NP24 and NP26 have the longest Sp tables (mending cracks, how long each medicine is allowable, the four periods and the two seasons of the rains cloth, allowable and unallowable thread and weaver).
  - Where the KV only says that the rest follows rule 1, 2 or 4 (NP21, 23, 28, 29), the 17 points give that rule's factors fitted to the article.
  - Months: jeṭṭhamūla = පොසොන්, āsāḷhī = ඇසළ, (pacchima) kattika = ඉල්.
  - Shared wording of 11–30 is in `h.py` (`JET`, `UJ`, `pann`, `ana`, `tri` …).
- In `pada` rows only bold and line breaks are shown, so use "• " there, never `- `, `###` or tables.
- Opening of the uddesa: `data/np-open.js` (`window.NP_OPEN`), shown by `pageNpUddesa()` (`#nissaggiya-uddesa`). The closing (“උද්දිට්ඨා ඛො…”, keys `e`, `es`) stands after the list, in Sinhala and English; the KV has no commentary on it.
- Pipeline: `pipeline/np/` (`h.py` cuts the sources by line range and corrects typing slips in the uploads, listed in `FIX`, and has helpers: `src(n)` → mūla, KV and Sp paragraphs, `cutter`, `tab`, `s17`, `SANC`, `UM`; `nN.py` holds the text of rule N; `dump.py N [mks]` prints its numbered source paragraphs; `chk.py` lists bracketed Pāḷi that is not word for word in the sources; `python3 build.py <site/data>` writes the data files and the short stories). For the next rule add its line ranges to `SRC` and write `nN.py` (`build.py` picks it up); `storyPali` in the data lists the story words that the app must colour as Pāḷi.
- English for NP2–NP30 (`data/nissaggiyaN-en.js`, `window.NN_EN`) is made unit by unit from the Sinhala data, so the structure is copied and a sentence used in several rules is translated once. In `pipeline/en/np/`: `node ext.js <site>` writes every Sinhala line or table cell with an id to `units.json` and `/tmp/uN.txt` (`{k …}` = k-th bold term); `tr/N.txt` holds the English as `id|text` (`{k}` puts in that term as romanised Pāḷi); `names.json` holds the titles; `node build.js <site> N…` writes the data files and prints ids still missing; `SITE=<site> node cmp.js N` compares structure and terms (bad must be 0). If a Sinhala text changes, run `ext.js` again and check the ids, since they are numbered in order.
- English: `data/nissaggiya1-en.js` (`window.N1_EN`), `data/np-open-en.js` (`window.NP_OPEN_EN`); sources in `pipeline/en/np/` (`n1.txt`, `common.py`, `python3 mk.py N <site/data>`, `python3 end.py <site/data>`, `SITE=<site> node cmp.js N`). Terms (rule from NS, for every language): the meaning comes first and the Pāḷi stands in brackets after it, e.g. “boundary (sīmā)”, **meaning** (**Pāḷi**), also for definitions and table heads; give the Pāḷi where the word first comes in a section, then use the plain word. Offence names, Saṅgha, bhikkhu, kathina, and names of people, places and texts stay as they are. English follows the common wording of Theravāda Vinaya translations (Brahmali on SuttaCentral); ordinary narration stays plain English. nissajjana = relinquish, adhiṭṭhāna = determine, vikappanā = assign, palibodha = obstacle, mātikā = key phrase, pattakallaṃ = “is ready”, kathinubbhāra = the kathina ends, atirekacīvara = extra robe, sāṇa = sunn hemp, bhaṅga = hemp; paccuddhāra = giving up the determination or the assignment, not “revoke”. A new rule also needs its English name in the `EN` map in app.js.
- The colouring of Pāḷi words uses the lists in `paliWords()`: add each new `NN` / `KV_NN` there.
- Later nissaggiya rules can point to NP1 for the forfeiture procedure (KV: the same for all nissaggiyas), adhiṭṭhāna, vikappanā and the vipatti summary.
- Readings to keep: a hole on the inner side (*orato*) of the margin breaks the adhiṭṭhāna of the three robes, one towards the edge (*parato*) does not; *muṭṭhipañcaka* / *muṭṭhittika* are kept as Pāḷi terms with "මිටි රියන්" beside them; *upacikā* = termites.

### Suddha Pācittiya (92/92), Sinhala and English (Sinhala 2026-12-26 to 27, English 2026-12-27)
- All nine vaggas (Musāvāda 1–10, Bhūtagāma 11–20, Ovāda 21–30, Bhojana 31–40, Acelaka 41–50, Surāpāna 51–60, Sappāṇaka 61–70, Sahadhammika 71–82, Ratana 83–92) are done in Sinhala, grouped by vagga on `#pacittiya-uddesa` (opening and closing text: `data/pc-open.js`, `window.PC_OPEN`).
- Key letter is **C** (P is Pārājika): `data/pacittiyaN.js` (`window.CN`), `data/kv-cN-pali.js` (`window.KV_CN`), page id `pacittiya-N`.
- Sources: the KV is in the upload (`9af96ff6…`, lines 4733–5961). The uploads hold only the Pārājika volumes of the Pāḷi and the Samantapāsādikā, so the Pācittiyapāḷi and the Pācittiya-aṭṭhakathā come from tipitaka.org (VRI, Roman edition, converted to Sinhala script): `sources/pacittiya-mula.md`, `sources/pacittiya-attha.md`, converter `sources/conv.py`. Slips of that edition are listed in `FIXP` in `pc.py`.
- Pipeline `pipeline/pc/`: `python3 dump.py N [mks]` prints the numbered source paragraphs; write `cN.py` (copy the layout of `c2.py`); `python3 build.py <site/data>`; `python3 wire.py <site> N` adds the rule to app.js and index.html; `python3 chk.py N` lists bracketed Pāḷi that is not word for word in the sources; `node test.js <site> N… [--shots]` checks the pages.
- Shared wording in `pc.py`: `AS17` (sañ/cit/lok/kus for a sacittaka lokavajja akusala rule), `ADIN` (adinnādāna samuṭṭhāna), `NOVV`, `ul`, `ol`, `bul`; `ref(R,i,j)` (printed mūla paragraph numbers for the headings), `YOP` (the yo pana row), `PADS` (padasodhamma) and `ELAK` (eḷakaloma) samuṭṭhāna, `WAV`/`KAY` (vacī/kāya kamma rows), `ANT`, `RL` (rule box), `MUL`/`ANU1`/`ANU` (rule labels), `NID`; `DUKV` (dukkha vedanā only), `SANT` (sāṇattika), `PP1` (paṭhamapārājika samuṭṭhāna), `SANC` (sañcaritta), `KIR`, `BSAN` (saṅghiko vihāro row), `sgt()` (saṅghika/puggalika rulings table, rules 14–18), `YF(M1)`; `ASADH` (asādhāraṇa), `UBH`/`EKU` (ubhato-/ekato-upasampannā), `ovan()` (no-offence table of rules 21–23), `ADDH` (addhāna samuṭṭhāna).
- Where the KV only points to another rule (25 → Nissaggiya 5, 28 → 27, 30 → Aniyata 1–2 and Pācittiya 45), the KV paragraph of that rule is added to `K1` and shown under a heading that names it. In 31–92 the pointer itself is translated in the KV section and in the aṅga row of the 17 (62 → 20, 67 → 27, 70 → Ariṭṭha 68, 75 → 74, 77 → 76, 82 → Nissaggiya 30, 87 → 86, 89–92 → 86/89). Rule 80: KV and Sp differ on the samuṭṭhāna; the page follows the KV and gives the Sp in a card. Local helpers in single files: `DHURA` (64), `THEY` (66, 78), `SAMAN` (68, 80); `VIPP` (from `np/h.py`) is the four-fold pācittiya table of rules 86–92; `KATHINA` and `SANC` are the samuṭṭhāna rows. Slips of the upload corrected in `cN.py`: rule 21 navāti, 22 anatthaṅgate, 29 sadisāni. Rule 30: the KV gives two samuṭṭhānas by reference (adinnādāna by Aniyata 2, paṭhamapārājika by rule 45); the page states both.
- `NOVV` must be followed by a sentence before a table, or the table is not rendered (`raw` in `test.js` must be 0).
- Words: omasavāda = අවමන් කොට බැණීම, pesuñña = කේලම, aññāpadesa = අනෙකෙකු මුවා කොට, davakamyatā = විහිළුවට, dubbhāsita stays as දුබ්භාසිත; sahaseyyā = සහසෙය්‍යාව, mātugāma = ස්ත්‍රිය, viññū purisaviggaha = දැනුමැති පිරිමියා, duṭṭhulla āpatti = දුටුල්ල ඇවැත, bhikkhusammuti = භික්ෂු සම්මුතිය, jātā/ajātā pathavī = ජාත/අජාත පොළොව; bhūtagāma/bījagāma = භූතගාමය/බීජගාමය, ujjhāpeti = අන් අය ලවා අවමන් කරවීම, khiyyati = නුගුණ කීම, mañca/pīṭha/bhisi/koccha = ඇඳ/පුටුව/මෙට්ටය/කොච්ඡය, leḍḍupāta = කැට හෙළුම් දුර, saṅghika/puggalika = සාංඝික/පුද්ගලික, vehāsakuṭi = උඩු මහල් කුටිය, āhaccapādaka = ගලවන පා ඇති, harita = හරිත (වගා), sappāṇaka = ප්‍රාණීන් සහිත; ovāda = ඕවාදය, bhikkhunovādaka = භික්ඛුනෝවාදක, garudhamma = ගරු ධර්ම, bhikkhunupassaya = භික්ෂුණී ආරාමය, saṃvidhāya = කතිකා කොට, visaṅketa = කතිකාව වෙනස් වීම, sattha = සාර්ථය, paripācita = පරිපාචිත, gihisamārambha = ගිහියන්ගේ සූදානම, pārivattaka = හුවමාරුව.
- English: `data/pacittiyaN-en.js` (`window.CN_EN`) for all 92 and `data/pc-open-en.js` (opening and closing). Made unit by unit like Nissaggiya 2–30, in `pipeline/en/pc/`: `ext.js` cuts the Sinhala into units with ids, `tr/N.txt` holds the English as `id|text` (`{k}` = k-th bold Pāḷi term, romanised by `roman.js`), `names.json` the rule names, `build.js` writes the data files, `wire.py` the script tags, `cmp.js` compares shape, terms and offence counts, `test.js` opens the pages (`PML=si` for Sinhala). `./chk.sh N…` runs all of these; `./todo.sh N` lists units without English. Ids follow the order of the Sinhala text, so if a line is added or removed in the Sinhala, the ids after it move: check the `missing` count and read the result.
- **Chinese, Hindi, Vietnamese, Japanese, Indonesian and Russian** (done 2026-12-28, all 92 rules, asked for by NS one language at a time): `data/pacittiyaN-<lang>.js` (`window.CN_<LANG>`) and `data/pc-open-<lang>.js` (`window.PC_OPEN_<LANG>`), translated from the Sinhala with the Pāḷi as a check. Tools and sources in `pipeline/pcx/`: `<lang>/bNN.txt` holds the text as `id|text` (`{k}` = k-th Pāḷi term, already bold and romanised), `<lang>/macros.txt` holds sentences used in many rules (`NAME|text`, used as `@NAME;`); `./chk.sh <lang> N…` builds and compares (`missing` and `bad` must be 0; `to look at` is only a hint), `python3 wireL.py <site> <lang>` adds the script tags, `./tpar.sh <lang>` opens every page (`clean 104`), `PML=<lang> node test.js <site> N --shots` takes pictures. Same warning about ids as for English. The remaining sections are described under "Six more languages for Pāṭidesanīya, Sekhiya and Adhikaraṇasamatha".
- A bold phrase in English is coloured as Pāḷi when all its words could be Pāḷi, and always when it stands in brackets. If plain English is coloured, add a word to `EN_PLAIN` in app.js or reword it.
- In the finished-by table (`vinita`) of 86–92 the Pāḷi gives a plain pācittiya in all four cases, not a nissaggiya one (corrected 2026-12-27).
- Rules 83–85 and 89–92 keep some Samantapāsādikā notes inside a story stage (`stages[].sp`); `stSp()` in app.js shows them after the story.
- Search in the Content tab finds the Sinhala and the Pāḷi, not the English text (the same for every section).
- `spSrc` in app.js is the small source label under the Samantapāsādikā cards (Pācittiya pages: පාචිත්තිය-අට්ඨකථා).
- The Claude artifact was last updated on 2026-12-23 and lacks the Nissaggiya and Pācittiya rules; the live site is the current version.

### Pāṭidesanīya (4/4), Sinhala (2026-12-27)
- Key letter is **D**: `data/patidesaniyaN.js` (`window.DN`), `data/kv-dN-pali.js` (`window.KV_DN`), page ids `patidesaniya-N`. The uddesa page is `#patidesaniya-uddesa` (`pagePdUddesa()`), with the opening and closing in `data/pd-open.js` (`window.PD_OPEN`); the KV has no commentary on them. Other languages do not show the section until `DN_XX` files exist.
- Sources: KV in the upload `9af96ff6…`, lines 5963–6018; the Pāḷi and the Samantapāsādikā from tipitaka.org (VRI, converted to Sinhala script): `sources/patidesaniya-mula.md`, `sources/patidesaniya-attha.md`, converter `sources/conv-patidesaniya.py`. Slips of that edition are in `FIXD` in `pd.py`.
- Pipeline `pipeline/pd/`: `pd.py` (shared wording, on top of `pc.py`), `dN.py`, `dump.py`, `build.py <site/data>`, `chk.py`, `wire.py <site>` (run once), `test.js <site> N… [--shots]`.
- The KV and the Sp differ in two places, and the pages say so: rule 2 (the KV only says "like the kathina rule"; the Sp calls it kiriyākiriya, which the page gives), rule 3 (the KV says "like eḷakaloma", so kāyakamma; the Sp as printed adds vacīkamma).
- Rule 4: the KV points to the cīvaravippavāsa rule for "āraññakāni"; that passage of Nissaggiya 29 is added to `K1` and shown under a heading that names it.
- Words: vosāsati = විධාන කරයි, apasādeti = ඉවත් කරයි, sekkhasammuti = සේඛ සම්මුතිය, paṭisaṃvidita = දන්වන ලද, paṭikkamana = ආසන ශාලාව, gharūpacāra = ගෙයි උපචාරය, sahadhammika = සහධාර්මික.

### Sekhiya (75/75), Sinhala (done 2026-12-27)
- Key letter is **E**: `data/sekhiyaN.js` (`window.EN`, N = the rule number), `data/kv-eN-pali.js` (`window.KV_EN`), page ids `sekhiya-N`. The uddesa page `#sekhiya-uddesa` (`pageSeUddesa()`, `SE_VAGGA`) lists all 75 by vagga. Opening and closing: `data/se-open.js` (`window.SE_OPEN`). Other languages do not show the section until `EN_XX` files exist.
- Done: all seven vaggas (1–75). 1–10 went live first (PR 56); 11–75 came in one PR, which NS approves before it is merged.
- Sources: KV in the upload `9af96ff6…`, lines 6020–6381; the Pāḷi and the Samantapāsādikā in `sources/sekhiya-mula.md`, `sources/sekhiya-attha.md`, made by `sources/conv-sekhiya.py` from the Sinhala-script files of tipitaka.org's official GitHub repository (`VipassanaTech/tipitaka-xml`, `sinh/vin02m1.mul.xml`, `sinh/vin02a1.att.xml`); all 75 rules are there.
- Pipeline `pipeline/se/`: `se.py` (cuts the sources, all 75 names, shared wording), `v1.py`…`v7.py` (one file per vagga, filling `RULES[n]`). Helpers in `se.py`: `pairs()` → `pair()` for the going / sitting rules (3–26); `gens()` → `gen()` for any other rule (pada cut from the mūla before “යො අනාදරියං”, own stories with `stories=`, a vatthu tuple, and `nid`/`pug`/`pan`/`sam`/`kir`/`kam` overrides for the 17 rows); `eaters()` → `bh()` for “න X භුඤ්ජිස්සාමි”; `teachers()` → `ds()` for the teaching rules 57–72; `full()` writes a story told in full; `AN(p)` = rule 1's no-offence Pāḷi + what the KV adds, `rules.py` (collects the vaggas), `dump.py A B` (source paragraphs), `build.py <site/data>`, `wire.py <site>` (safe to run again; rules must be added in order), `chk.py [N…]`, `test.js <site> N…  [--shots]`. Do not import a module called `build` from here: `np/build.py` comes first on the path and writes files.
- Rule 1 carries what is common to all 75 (why no number is given, dukkaṭa through disrespect, the no-offence cases, the three factors, the table of samuṭṭhānas). `sev()` gives the 17 rows of the 53 rules of the paṭhamapārājika kind; rules 11–14, 37, 43, 57–72 need the samuṭṭhāna of that table (samanubhāsana, theyyasattha, dhammadesanā).
- Readings to keep: the feeling is dukkha only (Samantapāsādikā); the Pāḷi of rules 5 and 6 does not list *āpadāsu*, but the KV says the no-offence cases are as in rule 1, and the pages say so. The sick are not let off in 30, 36, 38 (KV, Sp). Rule 34's Pāḷi list lacks *aññassatthāya* (29 has it). Rule 39's Pāḷi lists *uttaribhaṅge*, but the KV gives it only from 40 on. Rule 60: the bow hung on the *shoulder* (KV *khandhe*) / *neck* (Sp *kaṇṭhe*); same ruling. Rule 48: the KV cites “පාචි. 623”, the Pāḷi is 624. Samuṭṭhāna by the KV's closing passage: 11–14, 43, 68–72 samanubhāsana; 37 theyyasattha; 57–67 dhammadesanā (kiriyākiriya, vacīkamma); the rest paṭhamapārājika. Anupaññatti for the sick told at 37, 57 and 75; the other teaching and toilet rules carry *agilāna* in the rule itself. Nidāna: 51 Kosambī; 55–56 Bhaggas (many monks); the rest Sāvatthī, Chabbaggiyas.
- Words: antaraghare = ගම තුළ, nivāseti = අඳියි, pārupati = පොරවයි, anādariya = අනාදරය, suppaṭicchanna = මනා ව වැසුණු, susaṃvuta = මනා ව සංවර, okkhittacakkhu = බිමට හෙළූ ඇස් ඇති, yugamatta = වියගසක් පමණ, ukkhittakāya = (සිවුර) ඔසවා ගෙන, vāsūpagata = වාසය පිණිස පැමිණි, khambhakata = ඉණෙහි අත් තබා ගෙන, oguṇṭhita = හිස වසා පොරවා ගෙන, ukkuṭikā = ඇඟිලි තුඩින් හෝ විලුඹින්, pallatthikā = දණ වෙළා ගෙන, sakkacca = සැලකිල්ලෙන්, pattasaññī = පාත්‍රයෙහි සිත් ඇති ව, sūpa = සුප, rasarasa = රසරස, samatittika = පාත්‍රයේ වාටිය දක්වා සම ව පිරුණු, thūpīkata = ගොඩ ගැසූ, sapadāna = පිළිවෙළින්, uttaribhaṅga = අතිරේක ව්‍යංජනය, kabaḷa = බත් පිඩ, ālopa = බත් කට, khajjaka = කැවිලි, phalāphala = පලතුරු, dava = සරදම, pānīyathālaka = පැන් බඳුන, paṭiggaha = පඩික්කම, chatta = කුඩය, daṇḍa = සැරයටිය, sattha = ආයුධය, āvudha = දුන්න, pādukā = පාදුකා, upāhana = පාවහන්, yāna = යානය, veṭhitasīsa = හිස වෙළූ, chapaka = සැඬොලා, harita = හරිතය, khela = කෙළ.


### Adhikaraṇasamatha (7/7) and the end of the Bhikkhu Pātimokkha, Sinhala (done 2026-12-27)
- One page, `#adhikaranasamatha-uddesa` (`pageAsUddesa()`), with no rule pages. Data: `data/as-open.js` (`window.AS`: `open`, `seven`, `list` (name, Pāḷi, which adhikaraṇa it settles), `cards` (5 KV cards), `end` and `nig` (recitation plus a KV card each), `fin` (the end note)). It is in the nav, the home grid (7/7), the TOC and search, in Sinhala and English; other languages show “ළඟදී” on the home card and hide the nav item.
- Sources: the recitation in the upload `9af96ff6…`, lines 1513–1573 (seven lines, closing, the nigamana of the whole Pātimokkha); the KV “අධිකරණසමථවණ්ණනා”, lines 6383–6420, ten paragraphs, all translated. Built by `pipeline/as/as.py <site/data>` (translations are written in the script).
- The KV says the four adhikaraṇas are settled by 2 (vivāda), 4 (anuvāda), 3 (āpatti) and 1 (kicca) samathas; the page shows that as a 3-column table. For the full detail the KV itself points to the Samathakkhandhaka and the Samantapāsādikā, which are not added.
- Words: sammukhāvinaya = සම්මුඛාවිනය, paṭiññātakaraṇa = පටිඤ්ඤාතකරණය, sammukhatā = සම්මුඛතාව, salākaggāhāpaka = සලාක ගන්වන්නා, ubbāhikā = උබ්බාහිකාව.
- With this the KV Bhikkhu Pātimokkha is complete in Sinhala (nidāna to the nigamana).

### English for Pāṭidesanīya, Sekhiya and Adhikaraṇasamatha (done 2026-12-27)
- With this the whole Bhikkhu Pātimokkha (nidāna to the nigamana) is in Sinhala and English. NS asked for it rule by rule and approved the merge in advance.
- Rule pages: `data/patidesaniyaN-en.js` (`window.DN_EN`), `data/sekhiyaN-en.js` (`window.EN_EN`), made unit by unit like the Pācittiya in `pipeline/en/se/` (`ext.js`, `pre.js` (102 units reused from pc/np), `tr/D1.txt`… `tr/E75.txt`, `names.json`, `build.js <site> KEY…`, `SITE=<site> node cmp.js KEY`, `test.js <site> D1 E5 … [--shots]`, `./todo.sh KEY`). Keys are D1–D4 and E1–E75.
- Uddesa pages: `data/pd-open-en.js` (`PD_OPEN_EN`), `data/se-open-en.js` (`SE_OPEN_EN`), `data/as-open-en.js` (`AS_EN`, same shape as `AS`; `list` entries are `[name, null, adhikaraṇa]` so the Pāḷi stays). `pageAsUddesa()` now uses `udX('AS')`/`enOver` like the other uddesa pages; `hasTr` returns `w('AS')` for it, and the home grid counts a page with no kids as complete when `hasTr` holds. TOC and search work in English too.
- English names of the 75 sekhiya rules are in the `EN` map in app.js (romanised Pāḷi names). `EN_PLAIN` gained: unbecoming, unsafe, one, two, three, four, farmers, reinstatement, rear.
- Words: antaraghare = in inhabited areas; anādariya = disrespect; sikkhā karaṇīyā = this is a training to be done; chatta = sunshade; daṇḍa = staff; sattha = blade; āvudha = bow (weapon); pādukā = sandals; upāhana = shoes; yāna = vehicle; pallatthikā = clasping the knees; veṭhitasīsa = with the head wrapped; oguṇṭhitasīsa = with the head covered; chapaka = outcaste; harita = green plants. Samathas (Brahmali): resolution face-to-face, resolution through recollection, resolution because of past insanity, acting according to what has been admitted, majority decision, further penalty, covering over as if with grass; adhikaraṇa = legal issue (arising from disputes, accusations, offences, business).

### Six more languages for Pāṭidesanīya, Sekhiya and Adhikaraṇasamatha (done 2026-12-28)
- Chinese, Hindi, Vietnamese, Japanese, Indonesian and Russian, asked for by NS ("continue for rest of it too"), one language at a time. With this the whole Bhikkhu Pātimokkha (nidāna to the nigamana) is in all eight languages.
- Files: `data/patidesaniyaN-<lang>.js`, `data/sekhiyaN-<lang>.js`, and `data/pd-open-<lang>.js`, `se-open-<lang>.js`, `as-open-<lang>.js`. In app.js `UD_X.<lang>` holds the names of these sections and rules. Do not edit the data files by hand; change the source text and rebuild.
- Sources and tools are in `pipeline/sex/`: `<lang>/bNN.txt` (`id|text`, `{k}` = k-th Pāḷi term), `<lang>/macros.txt` (`NAME|text`, used as `@NAME;`), `r/<lang>/tpl.txt` + `rules.txt` + `names.txt` (the lines that all 75 sekhiya share, filled in per rule by `gen.py`), `ud/<lang>.txt` (uddesa pages), `<lang>/names.txt` (rule names).
- `./all.sh <lang>` generates, builds and compares (`missing` and `bad` must be 0; `OFFENCE` and `NUM` lines are hints only), `python3 terms.py <lang>` checks the Pāḷi terms, `python3 mknames.py <lang>` and `python3 wire.py <lang>` put the names into app.js and the script tags into index.html, `./pt.sh <lang>` opens the 83 pages (expect `errors []`). `python3 need.py A B` prints the Sinhala of a range of ids. The scripts expect the folder at `/home/user/work/se` and the repo at `/home/user/patimokkha`.

---

### Home page cards (NS's request, 2026-12-30)
- The progress bar and the “n / n සූදානම්” badges are gone because every rule is done. Each section card has the colour of its offence from the colour key (`UDC` in app.js): Nissaggiya and Pācittiya share one, Sekhiya has the dukkaṭa colour. Aniyata blends pārājika, saṅghādisesa and pācittiya; Adhikaraṇasamatha is grey because it is not an offence.

### Easier reading (NS, 2026-12-30)
- NS chose three changes: on phones the three rule tabs stay on one line and the word analysis (`.pada`) shows one card per word (CSS only, last block of app.css); `pager()` in app.js puts “පෙර / ඊළඟ” at the end of every study page, in menu order, leaving out recitation pages and pages without a translation; in the origin story (`.canon`) only Pāḷi words and offence names stand out, so `**bold**` in a story no longer shows as bold (the data keep it, and bold elsewhere is unchanged).
- NS did not choose the “එක බැල්මට” summary card at the top of each rule (rule, aṅga, anāpatti, āpatti from `s17`); do not add it unasked.
- Long Pāḷi is shown part by part with the meaning of each part under it (NS, 2026-12-30): the Nidāna, 68 long rule texts and the uddesa closings, in Sinhala so far. `site/data/rule-parts.js` holds only the opening words of each part (`p` Pāḷi, `si` Sinhala); `pairHTML()` in app.js cuts there. A language without a list, or a text in which an opening is not found, shows the whole Pāḷi and then the whole meaning. After changing the wording of such a rule, run `node build.js <repo>/site --show` in `patimokkha-app/pipeline/parts/` (project files) and read the pairs: the cut lists there count clauses. To add a language, add its cuts there under its code.

### Sharing and the Android app, started 2026-12-30
- The Share button (header, and settings) opens the device's own share menu at once (`nativeShare()` in app.js; NS's decision, 2026-12-30: no separate WhatsApp, Facebook … buttons). Behind it `openShare()` leaves a small window with the link, one copy icon and sending without internet; it closes by itself after a share. A browser without a share menu shows only the window. Its texts are in `SHARE` (si, en, zh, hi) and in `LX.<lang>.share` (vi, ja, id, ru). The picture WhatsApp shows beside the link is `site/share/preview.png` (`og:` tags in index.html).
- A web app cannot be passed on by Bluetooth, so `android/` holds a small Android app (Java, no libraries) that shows the same site from a copy inside it: Sinhala and all recitations (`site/share/patimokkha.apk`, 23 MB), plus language packs of about 1 MB each. `site/share/` is left out of version.json and the ZIPs.
- The app runs under the site's real address and answers requests from its own copy (`Site.java`), so `sw.js` updates it from the internet as in a browser, downloading only changed files. When offline it hands `sw.js` its own version.json marked `X-Bundled`; `sw.js` never goes back to an older version because of it.
- `window.PMApp` exists only in the Android app: `has(path)` (is this recording inside), `shareText`, `shareApp(bluetooth)`. Android's Bluetooth receiver refuses .apk but takes .zip, so the Bluetooth button sends Patimokkha.zip with the .apk inside; the other button sends the .apk (Quick Share, WhatsApp).
- Languages (NS's request, 2026-12-30): only the chosen language is installed, on top of Sinhala, which every language needs. Choosing another one asks first (`chooseLang()` in app.js), downloads it and keeps the earlier ones (`pm-langs`; `sw.js` holds the same list in `__lang__`). `sw.js` leaves out the script tags of languages that are not installed. This holds for the web app and the Android app.
- Language packs: `site/share/packs/<versionCode>/<lang>.pack`, made by `android/build.sh`. An APK cannot be signed again on a phone, so packs travel in its "APK Signing Block", in entries that the signature does not cover and Android ignores (`Packs.java`). A pack is used only if its sha256 is in the signed `packs.json`. So a phone can send one file with exactly its own languages, and `tools/build.py` can make `patimokkha-<lang>.apk` for the site at each deploy without the key (git-ignored, about 170 MB on GitHub Pages). **Never delete older pack folders:** phones with an older app download from them.
- **Content changes need no new app file**; installed apps update themselves. Rebuild it now and then so that people who get it offline start with newer text (each build adds 31 MB, with its packs, to the repository, so not for every change): `KEYSTORE=/mnt/project-files/patimokkha-app/android-signing/patimokkha.keystore KEYPASS=$(cat …/password.txt) android/build.sh <versionCode>`, versionCode one higher than before (the first is 1). Build after all other changes to `site/`.
- **The signing key is only in the project files, `patimokkha-app/android-signing/`. Never commit it.** If it is lost, phones refuse new versions until the old app is removed.
- Test on an emulator: run the workflow "Android app test" by hand on GitHub (Actions tab); it runs `android/test.js` with the internet off.
- Google plans to ask every Android developer to register, worldwide, during 2027 (checked 2026-12-30). After that, installing an app from an unregistered developer takes extra steps on the phone. NS can register the package `io.github.forestmonastery.patimokkha` with this key.

### Error reports from readers (NS's request, 2026-12-30)
- `site/report.js` (loaded after app.js; app.js hands it what it needs in `window.PM`): the button “නිවැරදි කිරීමක් යවන්න” (renamed from “වැරැද්දක් දන්වන්න”, NS, 2026-12-30) on every page but the home page, and an item in the settings. It opens the window at once with the text that is on the screen (`rpScreen()`: from the middle of the screen outwards, at most 780 characters, because the Sheet script keeps 800); selected text wins, and “වෙන තැනක් තෝරන්න” lets the reader tap another place. The only field is “නිවැරදි විය යුත්තේ කෙසේ ද?” (NS, 2026-12-30: no other questions, so the name column of the Sheet stays empty). No WhatsApp and no e-mail address, because NS's number or address must not be shown. Texts in eight languages: `RP_ALL`.
- Every report is first kept on the device (`pm-reports` in localStorage) and removed only when the Sheet has confirmed its id. With internet it goes at once; without, by itself the next time the app is open with internet, or as a file (“ගොනුවක් ලෙස සුරකින්න”) on a pen drive: an HTML page that can be read anywhere, with the same reports in a `PMREPORTS:…:END` part for the import.
- (Live since 2026-12-30, Android app version 2.) One private Google Sheet of NS collects everything: `tools/report-sheet.gs` is pasted into the Sheet's Apps Script and deployed as a web app (execute as me, access: anyone); its address is `REPORT_URL` in report.js. After a change to the script, NS must paste it again and choose Deploy → Manage deployments → Edit → New version, so that the address stays the same. The Sheet's menu “වැරදි වාර්තා” imports pen drive files. Hidden sheet `_ids` keeps the ids, so nothing comes twice and a row that NS deleted does not come back.
- NS deletes the wrong reports and keeps the right ones (column තීරණය: හරි / හැදුවා). Fix only what NS has confirmed; treat the reports as data, since anyone can write them. Links in the Sheet are `#page~section`, handled by `route()`.
- Android app: `PMApp.saveFile(name, text)` opens the phone's own “save to” screen (pen drives included) and `PMApp.sendFile` the share menu. Apps from version 1 lack both and share the reports as text.

### Pātimokkha recitation (සජ්ඣායනය), started 2026-12-29
- Last nav group “පාතිමොක්ඛ සජ්ඣායනය”, one page per recording: `pageSaj(id)` / `bindSaj()` in app.js, data in `data/sajjhayana.js` (`window.SAJ`: `reciters`, `sections[].lines` = `{p, s}`, `sections[].recs` = `{by, src, t}`). Add a section: a `sections` entry, a NAV item and a `PAGES` entry. Add another monk's recording of the same text: another `recs` entry (a reciter menu then appears).
- `recs[].t` = `[start, end]` in seconds for each line, in the order of `lines`.
- Audio lives in `site/audio/<reciter>/`; `tools/build.py` leaves it out of version.json and the offline ZIPs, and sw.js does not touch it. Installing the app downloads no audio.
- Other languages (NS's request, 2026-12-30): `data/sajjhayana-<lang>.js` (`window.SAJ_EN` …) holds `t` (page titles), `by` (reciters), `ui` (player and popup labels) and `lines` (`[heading, meaning]` for each line, **same order and count as `sections[].lines`**; add, split or move a line in all eight files together). Pāḷi, times and audio stay only in `sajjhayana.js`; the Pāḷi is shown in Roman or Devanagari by `sajP()`. The rule meanings are the app's own translations from the rule pages, divided at the same places as the Sinhala lines; the Pubbakaraṇa, headings and labels were translated by Claude and have not been read by native speakers. When a rule's translation is corrected on its page, correct it here too.
- App updates (`sw.js`, reworked 2026-12-29): changed files are fetched six at a time (three tries each) into the cache `pm-next` and moved to `pm-files` only when all have arrived, so a cut update keeps the old app working and the next open fetches only the rest. The index page is served with `?h=<hash>` on every offline script and stylesheet; without it `location.reload()` took the old `app.js` from the browser's memory (GitHub Pages sends max-age=600), so people saw the old app until they opened it a second time. Copies installed before this change still need that second open (or the button in the toast) once.
- Pāḷi checked again (NS's request, 2026-12-30), word by word: all sections against the KV upload and against `vin04t.nrf`, `vin01m.mul`, `vin02m1.mul` of `VipassanaTech/tipitaka-xml`; Pubbakaraṇa, which is not in the canon, against two printed versions (BPS bp627s and dhammarain's Saṅghuposatha Pubbakaraṇādi Vidhi). Corrected: ඕකාසේ → ඕකාස (first Pubbakaraṇa question, spotted by NS; both printed versions), වත්ථානි → වත්තානි, උතුනිධ → උතූනීධ, මනසිකරෝම → මනසි කරෝම, ඔතිණ්ණෝ → ඕතිණ්ණෝ (saṅghādisesa 2–4). NS then decided (2026-12-30) that the Dvemātikāpāḷi (`vin04t.nrf`) is the standard for these texts, so the recitation text follows it wherever it covers the passage (exceptions by NS: විහරන්තෝ stays in pāṭidesanīya 4; no ථේරා in pācittiya 24, and none in its meaning in any language, only in this tab): අප්පච්චක්ඛාය in pārājika 1, සංඝේ in 80, මුද්ධාභිසිත්තස්ස in 83, සබ්බහත්ථං in sekhiya 42, ධාරයාමීති at the end of the nidāna, කථිනවග්ගෝ, ඕවාදවග්ගෝ, ආරාධනං කරෝම. Kept as NS supplied them, confirmed by NS the same day: the closing titles නිදානුද්දේසෝ පඨමෝ … අනියතුද්දේසෝ චතුත්ථෝ (Dvemātikā: නිදානං නිට්ඨිතං, පාරාජිකං නිට්ඨිතං, …), නිස්සග්ගියා පාචිත්තියා ධම්මා නිට්ඨිතා and ද්වේනවුති පාචිත්තියා ධම්මා නිට්ඨිතා.
- Offline audio (NS's decisions, 2026-12-29 and 30): opening a recitation asks in a popup (`sajAsk()`) whether to download **all** recordings; accepting saves them one by one in the cache `pm-audio` (`sajGetAll()`, `sajFetch()` in app.js), the opened one first, so they play offline and survive app updates. Consent is kept in `pm-saj-all`: a cut download, or recordings added later, continue without asking. "දැන් එපා" is remembered until the app is reopened; the button under the title stays. Each `recs` entry needs `kb` (file size in 1000 bytes) for the MB shown. Saved files that are no longer in `sajjhayana.js` are removed after the next download, so **give a replaced recording a new file name**; otherwise people keep the old one.
- Pubbakaraṇa: 38 lines, text, meaning and whole-second times supplied by NS (2026-12-29), who also confirmed that the recording may go on the public site. 19 starts were moved by under a second to the end of a clear pause in the audio; the other 19 are as supplied. NS's spelling with ē/ō (නමෝ) is kept; only සුනාතු was corrected to සුණාතු.
- Nidānuddesa: 10 lines supplied by NS (2026-12-29); all starts match clear pauses in the audio. Corrected from the KV source: සුණාතු, සන්තී ආපත්ති, පාළි. The reciter is from the file's tags.
- Pārājikuddesa: 8 lines supplied by NS (2026-12-29); all starts match clear pauses. Corrected from the KV source: පටිසේවෙය්‍ය, අත්තුපනායිකං, සමනුග්ගාහීයමානෝ, ධාරයාමීති.
- Saṅghādisesuddesa (17 lines) and Aniyatuddesa (5): times, headings and meanings from NS (2026-12-29); all starts match clear pauses. NS's Pāḷi for rules 10–13 was shortened with “...”, so the Pāḷi of both sections is the KV source text converted to NS's ē/ō spelling. The full text of 10–13 fits the length of the audio at the same speed as the other rules. The meanings of SD 6–13 are the app's own (see below).
- Nissaggiya (32 lines: opening, 30 rules, closing): times, headings and meanings from NS (2026-12-29); all starts match clear pauses. NS's Pāḷi for rules 8, 9, 10, 22, 27 and 29 was shortened, so the Pāḷi is the KV source text in NS's spelling; the full rules fit the length of the audio. Changed in rule 7: heading to තතුත්තරි, and උතුරුසළුව to තනිපට සිවුර.
- Pācittiya (94 lines: opening, 92 rules, closing): times, headings and meanings from NS (2026-12-29); all starts match clear pauses. Many rules were shortened in NS's Pāḷi, so the Pāḷi is the KV source text in NS's spelling, with two lost spaces mended (73 උද්දිස්සමානේ න, 85 අනාපුච්ඡා විකාලේ); the third vagga is named භික්ඛුනෝවාදවග්ගෝ as NS has it (KV: ඔවාදවග්ගො). Rule 24 follows NS's text without ථේරා, which also fits the audio better. To check by ear: 80 (සංඝේ / NS සංඝිකේ), 83 (මුද්ධාභිසිත්තස්ස / NS මුද්ධාවසිත්තස්ස).
- Pāṭidesanīya (4 rules, opening, closing): from NS (2026-12-29), all starts match clear pauses. KV Pāḷi, but rule 4 keeps NS's විහරන්තෝ, which the KV lacks and the length of the audio favours.
- Sekhiya (75 rules, opening, closing): from NS (2026-12-29), all starts match clear pauses. KV Pāḷi, with a lost space mended in 18 and සබ්බං හත්ථං in 42 (as NS and the rule page have it; KV: සබ්බහත්ථං).
- Adhikaraṇasamatha and the closing of the Pātimokkha: from NS (2026-12-29), all starts match clear pauses. KV Pāḷi (සත්ත අධිකරණසමථා, තස්සපාපියසිකා, එත්තකං තස්ස; NS: සත්තාධිකරණසමථා, තස්සපාපිය්‍යසිකා, එත්තකන්තස්ස) and NS's meanings. The summary and the last instruction are split into 9 and 3 lines. The sādhu line is NS's and is not in the KV.
- Meanings (NS's decision, 2026-12-29): SD 6–13, Nissaggiya, Pācittiya, Pāṭidesanīya and Sekhiya use the final `rule.s` of `data/<rule>N.js` with bold and bracketed Pāḷi removed, plus NS's “(… වර්ගය නිමියේය.)”. If a rule's translation changes there, change it here too.
- Long rules (NS's decision, 2026-12-29): rules of about 28 seconds or more, and SD 14, are split into sentence-sized lines. Only the first line has a heading (`h`); the others have `h: ""`. The inner times were found by matching the length of each part to the pauses in the audio; nobody has checked them by ear.

## 2. Sources (uploaded by the user)

These are the VRI CST4 texts in Sinhala script, in `/mnt/project-files/uploads/hearth/`:

| File | Content |
|---|---|
| `9af96ff6-…` | Kaṅkhāvitaraṇī (whole). P4 commentary is at about lines 4043 and 4046; the pārājika closing is at 4052; Saṅghādisesa starts at 4062 (`## සඞ්ඝාදිසෙසකණ්ඩො`). |
| `b19c95bb-…` | Pārājikapāḷi (Vinaya mūla). P4 is at about lines 1542–2283. |
| `d10e1d21-…` | Pārājikakaṇḍa-aṭṭhakathā (Samantapāsādikā). P4 is at about lines 5171–5544. |

**Saṅghādisesa sources are in the same uploads:** mūla `b19c95bb-…` from line 2284 (`## 2. සඞ්ඝාදිසෙසකණ්ඩං`; SD2 at 2971 … SD13 at 5250, Aniyata at 5395); Sp `d10e1d21-…` from line 5545 (SD2 at 5736 … SD13 at 6803, nigamana 6949); KV `9af96ff6-…` from line 4062. The SD uddesa text and its closing are in the KV file at about lines 109–200.

### Cleaning the source text
- Remove page markers such as `|ප්0.0033|`, `|ම්0.0124|`, `|ව්0.0127|`. Regex: `\|[^|\s]*\d\.\d+\|`
- Fix the broken `ඖ` glyph: `්ඖ` → `ු` usually. Exceptions: `ගත්ඖභතො` → `ගතඋභතො`, `සීතල්ඖදකො` → `සීතලොදකො`, `ස්ඖපාදාන` → `සඋපාදාන`. Assert that no `ඖ` remains.
- Strip `<em>`, `<p align>`, and paragraph numbers `**123.**`.

---

## 3. App structure (`site/`)

```
index.html   loads data/*.js (window globals) and then app.js
app.js       NAV, PAGES, PAGE_DATA, renderers (pageRule, pageBN, uddesa pages), search, settings
app.css      styles (CSS variables --canon, --kv, --sp, --pali, --par, --thu, --duk, --ana)
sw.js        service worker; reads version.json
data/
  kv-pN-pali.js   window.KV_PN = [{v:bool(verse), t:"KV Pāḷi paragraph"}]   (all KV paragraphs, in order)
  parajikaN.js    window.PN = {...}   (see below)
  story-short.js  window.STORY_SHORT = {'parajika-N': [md, md, ...]}   (one short story per story)
  nidana.js, kv-nidana-pali.js, bahira-nidana.js
```

### Adding a rule page (what P4 needed)
1. NAV: give the kid `pl: 'යො පන භික්ඛු … Pāḷi opening …'` and remove `soon: true`.
2. `PAGE_DATA['parajika-N'] = () => [window.PN, window.KV_PN]` (used by search and the TOC).
3. `PAGES['parajika-N'] = () => pageRule(window.PN, window.KV_PN)`.
4. UDDESA counter: `['පාරාජික', 4, 'parajika-uddesa', <done count>]`.
5. Add `<script src="data/kv-pN-pali.js">` and `<script src="data/parajikaN.js">` to `index.html`, before `story-short.js`.
6. Add the short stories to `story-short.js`.

`pageRule` is generalised: a rule object may carry `key` (`'S1'` … `'S13'`; default `'P' + no`). The key gives the id prefix (`s1-story`, `s1-vv-2` …), the window names of translations (`S1_EN`, `S1_ZH`, `S1_HI`) and the eyebrow (“සංඝාදිසේස උද්දේසය · … (ශික්ෂාපද N / 13)”). `pkey(pageId)` maps `sanghadisesa-N` → `sN` for the TOC.

Adding a Saṅghādisesa rule N: build `data/sanghadisesaN.js` (`window.SN`, `id:'sanghadisesa-N'`, `key:'SN'`) and `data/kv-sN-pali.js`; add both to `index.html` before `story-short.js`; add `PAGE_DATA` and `PAGES` entries; set the NAV kid's `pl` and remove `soon`; bump the UDDESA count; add the short stories under `'sanghadisesa-N'`.

Colour: saṅghādisesa words (සංඝාදිසේස / සඞ්ඝාදිසෙස, saṅghādisesa, संघादिसेस) are auto-coloured with `--sd` (rose).

### Rule data object (`window.PN`, `window.SN`)
```js
{ id:'parajika-4', no:4, title:'සිව්වන පාරාජිකය', name:'උත්තරිමනුස්සධම්ම සික්ඛාපදය',
  stories:[ { id, title, tag:'මූලපඤ්ඤත්තිය'|'අනුපඤ්ඤත්තිය',
              stages:[{h, b(md)}],
              rule:{lab, p(Pāḷi, may contain {{a1|…}}), s(Sinhala md)},
              sp:[{t, s(md), p(Sp Pāḷi)}] } ],
  pada:[ {w(word), p(mūla Pāḷi), s(Sinhala; lists are flattened inline)} ],
  padaSp:[ {t, s, p} ],                       // Sp cards after the pada table
  vinita:[ {h, b(md: callout + table), sp:[{t,s,p}]} ],
  kvGroups:[ {h, items:[{i:<KV index>, t, s(md)}]} ],
  kvSp:[ {kv:<KV index or -1>, t, s, p} ],     // Sp cards under a KV card (-1 = "rest" section)
  s17pali:[5,6,8],                             // s17 rows whose Pāḷi is shown
  s17:[ {pt(Pāḷi term), t(Sinhala), p, s} ] }  // 17 rows; order below
```
The s17 rows, in order: නිදාන, පුග්ගල, වත්ථු, පඤ්ඤත්තිවිධි, ආණත්ති, ආපත්ති, අනාපත්ති, විපත්ති, අඞ්ග, සමුට්ඨාන, කිරියා, සඤ්ඤා, චිත්ත, වජ්ජ, කම්ම, කුසලත්තික, වෙදනාත්තික.

### Markdown used in data strings (`blocks()` / `inline()` in app.js)
- `**bold**` (no single-`*` italics)
- `### heading`
- `!! callout`
- `- ` and `1. ` lists; nest by indenting 2 spaces
- `| a | b |` tables
- `=> a → b` flow
- `{{a1|…}}`: anupaññatti highlight; `{{r|…}}`, `{{e|…}}`, `{{s|…}}`: emphasis marks

**Pitfall:** a `1.` list followed by a `- ` list at the same depth merges into one list, even across a blank line. Put a `### heading` or a plain paragraph between them. `pipeline/p4/chk.py` detects this.

Āpatti words (පාරාජික, සංඝාදිසේස, ථුල්ලච්චය, පාචිත්තිය `--pac`, පාටිදේසනීය `--pat`, දුක්කට, දුබ්භාසිත `--dub`, අනාපත්ති…) are **auto-coloured** by `apTerms()`; නිස්සග්ගිය පාචිත්තිය takes the pācittiya colour, and `AP_SKIP` leaves out the book title පාචිත්තියපාළි and the non-offence phrase සුභාසිත-දුබ්භාසිත. Do not bold them for colour.

### Tabs on a rule page
1. **කථා වස්තුව**: stories (short or full switch), pada bhājanīya, vinītavatthu
2. **කඞ්ඛාවිතරණී**: KV cards plus attached Sp cards
3. **සප්තදසාකාරය**: the 17-row table

---

## 4. Content rules agreed with the user (must follow)

1. **Add nothing that is not in the Pāḷi or aṭṭhakathā.** No outside opinions or modern examples.
2. Every section shows its source with a “මූලාශ්‍රය:” line; the renderer does this.
3. No underlines. Do not bold āpatti words (they are auto-coloured).
4. Pāḷi is always available but **collapsible** (“පාළි පාඨය” details).
5. Write **natural modern Sinhala** but keep Theravāda terms (ධ්‍යානය, අධිමානය, සංවාසය…).
6. Lists or tables have **at most 3 columns**.
7. Use honorifics everywhere: භාග්‍යවතුන් වහන්සේ, බුදුරජාණන් වහන්සේ, භික්ෂූන් වහන්සේලා, තෙරුන් වහන්සේ, ආනන්ද තෙරුන් වහන්සේ, “… සේක”. Wrongdoing monks in the story may be “භික්ෂූහු”.
8. **Pāḷi terms inside a translation are bold**, in parentheses after the Sinhala: e.g. `නොදැන ම (**අනභිජානං**)`.
9. Spell **බ්‍යඤ්ජන**, not ව්‍යඤ්ජන. One old “ව්‍යඤ්ජනය (අකුරු)” in `parajika1.js` is still unconfirmed with the user.
10. Give the Pāḷi name in parentheses for list items.
11. **No Pāḷi subtitles under headings.** This was tried and removed at the user’s request.
12. **Vinītavatthu** go in short ruling tables (`| අවස්ථාව | තීන්දුව |`, or 3 columns), with an optional `!!` callout for the principle. **Every group gets a short Sp note.** The note must **not repeat** what the Pāḷi or the table already makes clear; add only what Sp adds.
13. Rulings must be **precise and complete**, including permissions and their conditions.
14. **Samantapāsādikā everywhere it adds something**, kept concise; do not repeat things already explained in an earlier rule. In the **KV tab**, do not add Sp cards where KV already points elsewhere (e.g. “samuṭṭhāna as in adinnādāna”) or where the සප්තදසාකාරය tab already covers it. The user removed such cards in P4.
15. **Story tab:** give both a **short version** that focuses on the incident causing the āpatti, as a numbered md list in `story-short.js`, and the full version. The short/full switch is a single segmented pill at the right of the කථා වස්තුව heading. Short is the default; the choice is stored as `storyMode`. Sp cards show only in full mode.
16. The full translation must convey the full meaning; nothing may be dropped. The user caught an omission once.

### Communication with the user
- The user writes Sinhala or Singlish and reads Sinhala replies.
- The user comments on the artifact. Answer in the comment thread **and** in the chat thread.
- Say “updated the artifact”; never say “published”.

---

## 5. Build, test, deploy

```bash
# 1. edit site files (working copy was /home/user/app = same layout as repo site/)
python3 tools/build.py .           # bumps version.json (hashes) + offline zip
# 2. local test
python3 -m http.server 8765        # then run Playwright checks (pipeline/test-p4.js):
#    no page errors; counts of stories/pada/vinita/sp/kv/s17; scrollWidth at 360px (baseline 370 is normal)
# 3. copy changed files to repo site/ and /mnt/project-files/patimokkha-app/web/
git -c user.name="santakovida-21" -c user.email="santakovida-21@users.noreply.github.com" commit -m "…

Co-Authored-By: …"  &&  git push origin main          # Pages deploys automatically
# 4. artifact: publish_files (mode patch) with base_version = last version,
#    listing changed files + version.json + sw.js
```
`site/version.json` is git-ignored because CI builds it.

---

## 6. Content pipeline (Python, in `pipeline/pN/`)

- `h.py`: loads the cleaned mūla (`mula.clean.txt`, paragraphs split on blank lines) and the Sp text (`sp.txt`, split on `\n\n`), and provides these helpers:
  - `M(prefix)`: the mūla paragraph that starts with the prefix
  - `MC(sub)`: the paragraph that contains `sub`
  - `clean()`
  - `S(i, …)`: cleaned Sp paragraphs
- `p1.py` stories, `p2.py` pada (+padaSp), `p3.py` vinita, `p4.py` kvGroups / kvSp / s17.
- `build.py` assembles `data/parajikaN.js` and flattens the pada lists.
- Saṅghādisesa: `pipeline/s2/` (same layout as s1) and `pipeline/s1/` (`cut.py` extracts and cleans a source by line range; `b/h.py`, `p1.py` … `p4.py`, `build.py <site/data>` write `sanghadisesa1.js` and `kv-s1-pali.js`).
- The KV Pāḷi file is generated straight from the KV source lines, with markers removed.
- The `/tmp/work/pN/mula.clean.txt` and `sp.txt` extracts are not kept. Regenerate them from the uploads by line range: cut the rule’s section, then strip markers and tags.

The Sinhala text itself is written by hand (by Claude) for each rule, following §4. The scripts only take care of the Pāḷi and the assembly.

---

## 7. Notes for an English translation (user’s next plan)

- The UI already has an `EN` label map with `tr()` / `T(si, en)` and the `pm-lang` setting, but **only UI labels** are translated; all content strings are Sinhala.
- A clean approach is to add parallel English data, either as `s_en` fields or as `data/en/parajikaN.js` overriding `s`, `h`, `t`, `b`. Render it when `lang === 'en'` and keep the same Pāḷi.
- Keep the same rules where they apply: no additions beyond the sources, Pāḷi terms in bold parentheses, honorific register (“the Blessed One”, “Venerable …”), at most 3 table columns, and Sp notes that do not repeat.
- Wait for the user’s prompt for the exact requirements.

## English mode notes (added)
- English text lives in separate files: `data/bahira-nidana-en.js` (window.BN_EN), `data/nidana-en.js` (window.NID_EN), matched to the Sinhala data by index. Translation scripts: `/mnt/project-files/patimokkha-app/pipeline/en/`.
- In English mode all Pāḷi passed through `paliInline()` / `pTxt()` is converted automatically from Sinhala script to Roman (IAST) by `roman()` in app.js. Keep the Pāḷi data in Sinhala script; do not add separate Roman copies.
- English typography: bundled Noto Sans ("PM Latin", fonts/noto-sans-latin*.woff2). The bundled Sinhala font's Latin subset misplaces diacritics, so never use it for IAST.

- **All four Pārājikas** in English: `data/parajika1-en.js` … `data/parajika4-en.js` (window.P1_EN … P4_EN) hold only the translated text fields (title, name, stories, pada `s` and padaSp `t/s` (plus pada `w` where the original word label is partly Sinhala), vinita, kvGroups incl. tables, kvSp `t/s`, s17 `t/s`, and `short` = the short stories). `pageRule()` overlays it on P1 with `enOver()` when `lang === 'en'` and a `window.P<n>_EN` exists; rules without one stay Sinhala. Source scripts: `pipeline/en/p1/`, `pipeline/en/p2/`, `pipeline/en/p3/` and `pipeline/en/p4/` (`mkp1.py` … `mkp4.py` build the JS). In EN mode `.pada td` may wrap anywhere so long romanised Pāḷi words don't widen the page on phones; `h2.title` may break long words for the same reason. `cmp.js` there checks that every English field has the same markdown block shape (tables, lists, callouts, marks) as the Sinhala.
- In English, bold text counts as Pāḷi (coloured) only if every word is Pāḷi-like; an English word that only ever appears in bold gets coloured by mistake. Check `main .pk` elements without diacritics after adding a file.

- **Saṅghādisesa in English** (added 2026-12-23): `data/sanghadisesa1-en.js` … `sanghadisesa13-en.js` (window.S1_EN … S13_EN) and `data/sd-end-en.js` (window.SD_END_EN: `ud` = opening page, `s` = closing text, `cards` = the six nigamanavaṇṇanā cards). Source texts and tools: `/mnt/project-files/patimokkha-app/pipeline/en/sd/` (`sN.txt`, `common.py`, `mk.py N` builds, `cmp.js N` checks shape, terms and offence counts). Edit `sN.txt` and rebuild; do not edit the built files. `EN_PLAIN` in app.js lists English words that would otherwise be coloured as Pāḷi. `parajika-uddesa` is still Sinhala in English mode.
- The Sinhala was corrected to follow the Pāḷi at these places (the English already did; no other language has Saṅghādisesa yet, so keep these readings when translating): SD1 v5 `thambheti` = stiffen; SD3 v3 "you do not give us"; SD5 factor 2; SD6 `patta` = feather, `upacikā` = termites; SD8 `bilaṅgadutiya` = with sour gruel, `na cittarūpaṃ`, `asammukhā`; SD9 (406) whose view; SD10–13 a motion and three announcements (not two); SD13 `chandagāmitā pāpenti` = they charge the bhikkhus with being led by desire, SD13 banishment is a motion and three announcements, and the dukkaṭa of 437 comes only at the second telling. `na cittarūpaṃ nhāyi, na bhuñji, na supi` (Bāhira Nidāna, prince Tissa) = did not bathe, eat or sleep as he wished; corrected in all seven languages.

## Chinese (中文) mode notes (added 2026-12-20)
- Third language `zh` (stored as `pm-lang = 'zh'`, `<html lang="zh-Hans">`). Header button cycles සිං → EN → 中.
- Chinese content so far: **Bāhira Nidāna** (`data/bahira-nidana-zh.js`, `window.BN_ZH`), **Nidāna Uddesa** (`data/nidana-zh.js`, `window.NID_ZH`), and **all four Pārājikas** — **Pārājika 1** (`data/parajika1-zh.js`, `window.P1_ZH`), **Pārājika 2** (`data/parajika2-zh.js`, `window.P2_ZH`), **Pārājika 3** (`data/parajika3-zh.js`, `window.P3_ZH`), and **Pārājika 4** (`data/parajika4-zh.js`, `window.P4_ZH`), same indexes and markdown shape as the EN files. All existing pages now have Simplified Chinese translations (`zhNote()` remains available as a fallback for future rules without a `-zh.js` file).
- From 2026-12-26 also **Saṅghādisesa** opening / 1–13 / closing (`sd-end-zh.js`, `sanghadisesaN-zh.js`) and **Aniyata** opening / 1–2 / closing (`an-end-zh.js`, `aniyataN-zh.js`), plus the Nissaggiya opening / closing (`np-open-zh.js`) and Nissaggiya 1–30 (`nissaggiyaN-zh.js`). Built with `pipeline/zh/` in the project files: `dump.js` lists the English strings as numbered blocks, the translation goes in `tr/<file>.txt`, `mk.js` checks shape, marks, numbers, Pāḷi terms and offence names and writes `<file>-zh.js`. Never edit `-zh.js` of these pages by hand.
- From 2026-12-26 the **same pages in Hindi**: `sd-end-hi.js`, `sanghadisesaN-hi.js`, `an-end-hi.js`, `aniyataN-hi.js`, and from the same day `np-open-hi.js`, `nissaggiyaN-hi.js` (1 to 30). Same tools folder (`pipeline/zh/`): `dumphi.js` lists the English strings, the translation goes in `hi/<file>.txt`, `mkhi.js` checks it and writes `<file>-hi.js`. Pāḷi is typed in Roman in `hi/*.txt` and turned into Devanāgarī by `hilib.js`; `=` on a line reuses the wording already used for the same English. Labels of the opening / closing pages: `HI_UD` in app.js. Hindi terms follow the Hindi Pārājika pages; the rule name is given by its meaning with the Pāḷi in brackets.
- Chinese terms: meaning first, Pāḷi in brackets; names stay Roman; 世尊, 尊者, 贤友, 大德; 僧残, 舍堕, 波逸提, 偷兰遮, 恶作, 无犯, 不定; 羯磨, 白 (ñatti), 羯磨语 (kammavācā), 通过敕令 (sāṇattika), 等起, 戒失坏 / 行失坏.
- Opening / closing pages: `udX(K)` picks `window.<K>_<LANG>`, `udT(X)` the labels (`ZH_UD`, keyed by the English label).
- zh shares everything that English mode does for Pāḷi (`lang !== 'si'`): Roman (IAST) Pāḷi, `isPaliEn` colouring (bold segments containing Chinese characters are never Pāḷi), Roman offence colours.
- UI labels: `ZH` map (same keys as `EN`, falls back to `EN`); home page: `ZH_EN` map keyed by the English text.
- CSS: English-mode rules use `html:not([lang="si"])` so they also apply to zh; zh-only rules at the end of app.css. Chinese glyphs use system fonts (PingFang SC, Microsoft YaHei, Noto Sans CJK SC …); nothing extra is bundled.
- To add Chinese for another page: add `data/<page>-zh.js` (e.g. window.NID_ZH / window.P1_ZH) and pick it in `pageNid` / `pageRule` the way `pageBN` picks BN_ZH.

## Hindi (हिन्दी) mode notes (added 2026-12-21)
- Fourth language `hi` (`pm-lang = 'hi'`, `<html lang="hi">`). Header button cycles සිං → EN → 中 → हि; Settings has a fourth हिन्दी button.
- Hindi content: **all six existing pages** are now translated — **Bāhira Nidāna** (`data/bahira-nidana-hi.js`, `window.BN_HI`), **Nidāna Uddesa** (`data/nidana-hi.js`, `window.NID_HI`), **Pārājika 1** (`data/parajika1-hi.js`, `window.P1_HI`), **Pārājika 2** (`data/parajika2-hi.js`, `window.P2_HI`), **Pārājika 3** (`data/parajika3-hi.js`, `window.P3_HI`), and **Pārājika 4** (`data/parajika4-hi.js`, `window.P4_HI`), matching the `_EN` files by index and markdown block shape. (`zhNote()` remains as fallback for future rules without a `-hi.js` file.)
- Pāḷi in Hindi mode is rendered strictly in **Devanāgarī script** via `deva()` / `pTxt()` in `site/app.js` (transliterated character-for-character from the Sinhala-script Pāḷi source fields; verified zero leftover Sinhala/ZWJ chars across all 263,457 Pāḷi chars). `isPaliHi()` colours bold Pāḷi terms using `DPW`, and `AP_RE_HI` auto-colours Devanāgarī offence terms (`पाराजिक`, `थुल्लच्चय`, `दुक्कट`, `अनापत्ति`).
- Font: bundled `fonts/noto-sans-devanagari.woff2` as "PM Deva" (Devanagari range only), with `letter-spacing: 0` in `html[lang="hi"]` rules in `site/app.css` to keep the Devanāgarī *shirorekhā* unbroken.
- UI labels: `HI` map (same keys as `EN`, falls back to `EN`) and `HI_EN` for the home page. Install help (`INSTALL.hi`), toasts, update status and search counts are in Hindi too.
- To add Hindi content for another page: add `data/<page>-hi.js` (same indexes and markdown shape as `_EN`) and load it in `site/index.html`; `pageBN`, `pageNid`, `pageRule`, `tocFor`, and `buildIndex` pick up `window.*_HI` automatically.

## Vietnamese · Japanese · Indonesian · Russian (added 2026-12-21)
- Four more UI languages: `vi`, `ja`, `id`, `ru` (`pm-lang`, `<html lang>` = the same code). Settings shows the eight languages in a 4×2 grid; the header button cycles සිං → EN → 中 → हि → VI → 日 → ID → РУ.
- Everything for them is in one `LX` object in `site/app.js` (after `HI_EN`). Each language has `m` (a map **keyed by the English text**: the `EN` values, the home-page strings and the page labels), `note` (the "not yet translated, shown in English" line), `rule()` (the rule-page eyebrow), `msg` (toasts, update status, search counts), `install` (install help) and `loc` / `btn`. `tr()` looks up `LX[lang].m[EN[key]]`; page renderers use `ux(englishText)`.
- **Vietnamese content** (added 2026-12-24): the same six pages as the other languages (`data/bahira-nidana-vi.js`, `nidana-vi.js`, `parajika1-vi.js` … `parajika4-vi.js`; window.BN_VI, NID_VI, P1_VI … P4_VI), translated from the `_EN` files. Source texts and tools: `/mnt/project-files/patimokkha-app/pipeline/vi/` (`dump.js` lists the English strings with numbers, `vi/<page>.N.txt` holds the translations, `node mk.js <site/data> <page>` checks and builds). Edit the `.txt` files and rebuild; do not edit the built files. In `isPaliEn` any text with a Vietnamese-only letter is never coloured as Pāḷi. A language appears on the site only when it is in all of these: `LANG_CHOICES` in app.js, the `langSeg` buttons in index.html, the file pattern in `sw.js`, and the pattern and lists in `tools/build.py`. Main terms: tỳ-khưu, đức Thế Tôn, Tăng, điều học, vô tội (anāpatti), không được cộng trú (asaṃvāsa), pháp thượng nhân (uttarimanussadhamma), sai điều đã định (visaṅketa).
- Content at first (2026-12-21): no translations. Pages without a translation behave exactly like English mode (`lang !== 'si'`): the `_EN` text with Roman (IAST) Pāḷi, plus the note. Pages that have no English yet (Saṅghādisesa) stay Sinhala, as in English mode. To add, say, Russian content later, add `data/<page>-ru.js` and pick it in `pageBN` / `pageNid` / `pageRule` the way `_ZH` / `_HI` are picked.
- Fonts (bundled, offline): `fonts/noto-sans-vietnamese.woff2` and `fonts/noto-sans-cyrillic.woff2` extend "PM Latin"; `fonts/noto-sans-jp-ui.woff2` ("PM JP", ~107 KB) holds only the Japanese characters that the `LX.ja` and `UD_X.ja` blocks use. **After changing Japanese UI text, run `python3 tools/jp-font.py site`** to rebuild it; any character it lacks falls back to the device's Japanese font.
- Main had lost the Saṅghādisesa 1–3 wiring in `app.js` (commit 265a1ff was made from an older `app.js`). This change restores it and keeps 265a1ff's Chinese terminology updates.

Vietnamese (vi) Saṅghādisesa: `sd-end-vi.js` and `sanghadisesa1-13-vi.js` are added in `site/data/` and wired in `index.html`. They are built from `pipeline/zh/vi/<file>.txt` (my translated text) with `pipeline/zh/mkvi.js` (dump the English still to do with `dumvi.js`, shared helpers in `vilib.js`). Aniyata (`aniyata1-2-vi.js`, `an-end-vi.js`) and Nissaggiya (`np-open-vi.js`, `nissaggiya1-30-vi.js`) in vi are added the same way (2026-12-26). Japanese (ja) Saṅghādisesa, Aniyata and Nissaggiya are added the same way (`sd-end-ja.js`, `sanghadisesa1-13-ja.js`, `an-end-ja.js`, `aniyata1-2-ja.js`, `np-open-ja.js`, `nissaggiya1-30-ja.js`), built from `pipeline/zh/ja/<file>.txt` with `mkja.js` (`dumja.js` lists the English, helpers in `jalib.js`). Indonesian (id) Saṅghādisesa, Aniyata and Nissaggiya are added the same way (`sd-end-id.js`, `sanghadisesa1-13-id.js`, `an-end-id.js`, `aniyata1-2-id.js`, `np-open-id.js`, `nissaggiya1-30-id.js`), built from `pipeline/zh/id/<file>.txt` with `mkid.js` (`dumid.js` lists the English, helpers in `idlib.js`). Russian (ru) Saṅghādisesa, Aniyata and Nissaggiya are added the same way (`sd-end-ru.js`, `sanghadisesa1-13-ru.js`, `an-end-ru.js`, `aniyata1-2-ru.js`, `np-open-ru.js`, `nissaggiya1-30-ru.js`), built from `pipeline/zh/ru/<file>.txt` with `mkru.js` (`dumru.js` lists the English, helpers in `rulib.js`).
