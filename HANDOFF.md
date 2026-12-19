# Kaṅkhāvitaraṇī & Vinaya Study Archive — Antigravity Continuation Handoff

This document summarizes everything built so far, all scholarly/editorial conventions requested by the user, technical architecture, and exact instructions for continuing development in **Antigravity**.

---

## 1. Project Overview & Tech Stack

- **Purpose:** Interactive Sinhala Vinaya study web application combining:
  1. **Vinaya Piṭaka Mūla** (Pārājikapāḷi: origin stories / *Kathāvatthu*, *Mūla* & *Anupaññatti* rules, *Padabhājana*, *Vinītavatthu*)
  2. **Kaṅkhāvitaraṇī Aṭṭhakathā** (with Sinhala-script Pāḷi toggles + full Sinhala commentary, *Mātikā* application, *Samantapāsādikā* (`Sp.`) cross-notes, and structured analytical tables)
  3. **Saptadasakāra (සප්තදසාකාරය)** — 17-point Vinaya analysis table per precept
- **Frontend Stack:** React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`
- **Package Scripts (`package.json`):**
  - `npm run dev` — Vite dev server on port `3000`
  - `npm run build` — Production build to `./dist`
  - `npm run lint` — TypeScript check (`tsc --noEmit`)
- **GitHub Pages Deployment:**
  - `vite.config.ts` uses `base: './'` (critical for subpath hosting at `https://forestmonastery.github.io/Patimokkha/`).
  - `public/.nojekyll` is present.
  - `.github/workflows/deploy.yml` builds `./dist` (with `npm install --legacy-peer-deps`) and deploys via GitHub Actions (`actions/deploy-pages@v4`).
  - **GitHub Repo Setting Required:** `Settings → Pages → Source: GitHub Actions`.
- **Bundled Source Data:**
  - `public/assets/aistudio/_______________-____________-________ab402637.md` (loaded via `${import.meta.env.BASE_URL}assets/aistudio/...` in `src/App.tsx`).

---

## 2. Completed Corpus (18 Active Sections)

1. **නිදානුද්දෙසො (Nidānuddesa)** — `src/data/nidana.ts`
   - Introductory verses (6 *gāthā*), *Pātimokkha* etymology, *Pubbakicca*, *Nidānuddesa* Pāḷi, 11 *Vipatti-sīmā*, 8 *Nimitta*, *Abaddhasīmā*, *Sabhāgāpatti*, 21 *Vajjanīya* persons, 9 *Uposatha*, *Chandadāna*, and *Yāvatatiyaṁ anusāvitaṁ*.
2. **චත්තාරි පාරාජිකා (Pārājika 1–4)** — `src/data/parajika1.ts`, `parajika2.ts`, `parajika3.ts`, `parajika4.ts`
   - Complete stories, *Padabhājana*, *Kaṅkhāvitaraṇī*, *Samantapāsādikā* (`Sp.`) notes, and 17-point *Saptadasakāra* tables.
   - Includes key scholarly tables: **පඤ්චවීසති (25) අවහාර** (placed prominently at the start of Pārājika 2 commentary), Bimbisāra *Pāda* standard (*වී ඇට 20 බර* checked & verified), and **චතුවීසති (24) පාරාජිකා** at the end of Pārājika 4.
3. **තෙළෙස් සංඝාදිසේසා (Saṅghādisesa 1–13)** — `src/data/sanghadisesa1_4.ts`, `sanghadisesa5_9.ts`, `sanghadisesa10_13.ts`
   - Full coverage of all 13 Saṅghādisesa rules (*Sukkavissaṭṭhi* through *Kuladūsaka* + *Saṅghādisesa Nigamana*).
   - **Important Structural Fixes Already Applied:**
     - `sg1-m-0` (*Saṅghādisesuddesa* opening: *"Ime kho panāyasmanto terasa saṅghādisesā..."*) was moved out of `කථාවස්තුව` (`tabGroup: 'pali'`) into `කඞ්ඛාවිතරණී` (`sg1-sub-kankha-intro`), so the Story tab opens directly with Ven. Seyyasaka's story (`sg1-c-1`), matching Pārājika 1.
     - Under **Saṅghādisesa 1**, added **one** concise summary of how **2,000 Saṅghādisesa offenses (*ද්වෙ ආපත්තිසහස්සානි*)** arise (`10 × 10 × 5 × 4 = 2,000`) inside **Samantapāsādikā's (`Sp.`) purple color-coded box** on `sg1-c-3` (with a compact summary table).
     - Separated **විපත්ති** and **අංග** onto separate bullets across all SG1–SG13 commentary summaries (never merged on one bullet).
     - Shortened `sg1-2` bullet 7 label from `අංග (විපත්තියට පසු ව වෙන ම — අංග 3 කි):` to `අංග 3:` per user feedback (*"short and sweet"*).

---

## 3. Codebase Architecture & Key Files

| File / Folder | Responsibility |
| --- | --- |
| `src/types/vinaya.ts` | Core TypeScript interfaces (`VinayaSection`, `VinayaParagraph`, `SectionSubtitle`, `SaptadasakaraItem`, `SourceProvenance`, `PreceptTab`, `TableBlock`, `ImportantNote`, etc.) |
| `src/utils/paliParser.ts` | Parses the Sinhala-script Pāḷi `.md` source into `ParsedSourceSection` arrays, strips VRI page markers, and converts Sinhala Pāḷi to IAST (`sinhalaToIast`) |
| `src/data/corpus.ts` | Builds all 18 active `VinayaSection` objects (`buildPhase1Corpus`) and lists `PLANNED_VINAYA_EXPANSION` |
| `src/data/nidana.ts` | Nidāna data + exports `ParagraphTranslationEntry` interface (`sourceGroup?: keyof ParsedSourceSection`) |
| `src/data/parajika1.ts` .. `parajika4.ts` | Pārājika 1–4 entries, subtitles, and 17-point *Saptadasakāra* arrays |
| `src/data/sanghadisesa1_4.ts`, `5_9.ts`, `10_13.ts` | Saṅghādisesa 1–13 entries, subtitles, and 17-point *Saptadasakāra* arrays |
| `src/components/NavigationPane.tsx` | Left sidebar with collapsible sections (`නිදානුද්දෙසො`, `[4] පාරාජිකුද්දෙසො`, `[13] සඞ්ඝාදිසෙසුද්දෙසො`) and overview cards |
| `src/components/ParagraphCard.tsx` | Renders Pāḷi box (collapsible for `kankhavitarani`), Sinhala translation, `tables`, `wordAnalysis`, `canonExtraNotes`, and purple `Sp.` `samantapasadikaNotes` (including optional `note.table`) |
| `src/components/FormattedText.tsx` | Markdown-like parser (`-` bullets, `**bold**`, `*italic*`), explicit `==token:text==` spans, and automatic Sinhala *Āpatti*/*Anāpatti* word colorizer |
| `src/components/SaptadasakaraTable.tsx` | 17-point Vinaya analysis table + Pāḷi toggle + filter/highlight for `vipatti` and `anga` |
| `src/components/SearchModal.tsx` | Full-text search across Sinhala, Sinhala Pāḷi, IAST, and table contents |
| `src/components/SettingsSheet.tsx` | Reader theme (`parchment`, `cream`, `mint`, `sky`, `night`), font size, highlights toggle |
| `src/index.css` | Theme CSS variables + uniform *Āpatti* highlight styles |

---

## 4. Strict User Guidelines & Editorial Rules (Must Preserve)

1. **100% Translated Sinhala Scholarly Copy:**
   - Every Pāḷi phrase or canonical term cited in translations/notes must be clearly explained in accurate, readable Sinhala. Never leave untranslated Pāḷi fragments standing alone.
2. **Single Explanation Rule & `Sp.` Purple Color Code Rule (CRITICAL):**
   - **Keep ONLY ONE explanation** of any point — do not duplicate it across Mūla, Kaṅkhāvitaraṇī, and Samantapāsādikā.
   - If an explanation is already in **Mūla**, do **not** repeat it from *Samantapāsādikā*.
   - If an explanation is already in **Kaṅkhāvitaraṇī**, do **not** repeat it from *Samantapāsādikā*.
   - Only add **Samantapāsādikā (`Sp.`)** when explaining a **special point specifically related to the offense** that is missing from Mūla and Kaṅkhāvitaraṇī.
   - Whenever an explanation comes from **Samantapāsādikā**, it **must** live inside `samantapasadikaNotes` so it renders in **Samantapāsādikā's own purple color code** (`Sp. · සමන්තපාසාදිකා අට්ඨකථාව` in `ParagraphCard.tsx`), not as a plain commentary card.
3. **Three-Tab Structure per Precept (`PreceptTab`):**
   - `pali` (`පෙළ · කථාවස්තුව හා පදභාජනය`): Strictly canonical *Kathāvatthu* (origin story), *Mūla/Anupaññatti* rule text, *Padabhājana*, *Vinītavatthu*, and *Samantapāsādikā* (`Sp.`) purple offense notes. Do **not** place *Uddesa* section preambles inside the story section.
   - `kankha` (`කඞ්ඛාවිතරණී · පද විවරණය`): Commentary, word definitions, *Mātikā* summary, special numerical matrices, and separate **විපත්ති** and **අංග** lines.
   - `saptadasakara` (`සප්තදසාකාරය · අංග 17`): 17-point analysis table (`vipatti` and `anga` items marked with `emphasis: 'vipatti' | 'anga'`).
4. **Concise Bullet Labels ("Short and Sweet"):**
   - Keep summary headings short and immediately scannable (e.g., `**අංග 3:**` instead of verbose parenthetical labels like `**අංග (විපත්තියට පසු ව වෙන ම — අංග 3 කි):**`).
5. **Uniform Āpatti Color Coding (`src/index.css` & `src/components/FormattedText.tsx`):**
   - Consistent severity gradient everywhere (explicit `==token:text==` and auto-matched Sinhala penalty words):
     - `parajika` → **Red** (`.hl-parajika`)
     - `sanghadisesa` → **Crimson-Rose** (`.hl-sanghadisesa`)
     - `thullaccaya` → **Orange-Amber** (`.hl-thullaccaya`)
     - `pacittiya` → **Amber / Ochre** (`.hl-pacittiya`)
     - `dukkata` → **Dark Yellow** (`.hl-dukkata`)
     - `anapatti` → **Green** (`.hl-anapatti`)
   - Additional semantic tags: `==ruling:...==`, `==exception:...==`, `==def:...==`, `==special:...==`.
   - **Rule for New Sections:** When adding Aniyata, Nissaggiya, or Pācittiya rules, update exclusion regexes in `src/components/FormattedText.tsx` (e.g., `PACITTIYA_SUFFIX_EXCLUDE` / prefix exclusions) so rule names/counts (e.g., *"පළමු පාචිත්තිය ශික්ෂාපදය"*) are not accidentally highlighted as an offense penalty.
6. **TypeScript Safety:**
   - `SourceProvenance` only permits `'vinaya_pali' | 'patimokkha_mula' | 'kankhavitarani'`.
   - `ParagraphTranslationEntry['sourceGroup']` must match keys in `ParsedSourceSection` (`src/utils/paliParser.ts`).

---

## 5. Planned Next Steps (for Antigravity)

The remaining Pātimokkha / Kaṅkhāvitaraṇī sections listed in `PLANNED_VINAYA_EXPANSION` (`src/data/corpus.ts`) are ready to be built using the exact same architecture:

1. **අනියත කණ්ඩය (`Aniyata 1–2`)** — Extend `paliParser.ts` for Aniyata headings in the source `.md`, create `src/data/aniyata.ts`, register in `corpus.ts`, `NavigationPane.tsx`, and `App.tsx`.
2. **නිස්සග්ගිය පාචිත්තිය කණ්ඩය (`Nissaggiya Pācittiya 1–30`)** — 3 Vaggas (*Cīvara/Kathina, Kosiya, Patta*).
3. **සුද්ධ පාචිත්තිය කණ්ඩය (`Pācittiya 1–92`)** — 9 Vaggas.
4. **පාටිදෙසනීය කණ්ඩය (`Pāṭidesanīya 1–4`)**.
5. **සෙඛිය කණ්ඩය (`Sekhiya 1–75`)** — 7 Vaggas.
6. **අධිකරණසමථ කණ්ඩය (`Adhikaraṇasamatha 1–7`)**.

**Optional Quick Polish:**
- Standardize remaining `**විපත්ති (ප්‍රධාන කොටස):**` and `**අංග (විපත්තියට පසු ව වෙන ම — අංග N කි):**` labels in `parajika1..4.ts` and `sanghadisesa1_4..10_13.ts` to the concise `**විපත්ති:**` and `**අංග N:**` format used in `sg1-2`.
- Verify every PR / edit with `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`).
