export interface ParsedSourceSection {
  gantharambha: string[];
  pubbakiccaMula: string[];
  nidanuddesaMula: string[];
  parajikuddesaMula: string[];
  nidanavannana: string[];
  parajikaIntro: string[];
  parajika1: string[];
  parajika2: string[];
  parajika3: string[];
  parajika4: string[];
  parajikaConclusion: string[];
  sanghadisesuddesaMula: string[];
  sanghadisesaIntro: string[];
  sanghadisesa1: string[];
  sanghadisesa2: string[];
  sanghadisesa3: string[];
  sanghadisesa4: string[];
  sanghadisesa5: string[];
  sanghadisesa6: string[];
  sanghadisesa7: string[];
  sanghadisesa8: string[];
  sanghadisesa9: string[];
  sanghadisesa10: string[];
  sanghadisesa11: string[];
  sanghadisesa12: string[];
  sanghadisesa13: string[];
  sanghadisesaConclusion: string[];
}

const CONSONANTS: Record<string, string> = {
  'ක': 'k', 'ඛ': 'kh', 'ග': 'g', 'ඝ': 'gh', 'ඞ': 'ṅ',
  'ච': 'c', 'ඡ': 'ch', 'ජ': 'j', 'ඣ': 'jh', 'ඤ': 'ñ',
  'ට': 'ṭ', 'ඨ': 'ṭh', 'ඩ': 'ḍ', 'ඪ': 'ḍh', 'ණ': 'ṇ',
  'ත': 't', 'ථ': 'th', 'ද': 'd', 'ධ': 'dh', 'න': 'n',
  'ප': 'p', 'ඵ': 'ph', 'බ': 'b', 'භ': 'bh', 'ම': 'm',
  'ය': 'y', 'ර': 'r', 'ල': 'l', 'ව': 'v', 'ස': 's',
  'හ': 'h', 'ළ': 'ḷ',
  // Conjunct / special Sinhala Pali glyphs
  'ඥ': 'jñ', 'ඦ': 'ñj', 'ඬ': 'ṇḍ', 'ඳ': 'nd', 'ඹ': 'mb', 'ඟ': 'ṅg',
};

const INDEP_VOWELS: Record<string, string> = {
  'අ': 'a', 'ආ': 'ā', 'ඉ': 'i', 'ඊ': 'ī', 'උ': 'u', 'ඌ': 'ū',
  'එ': 'e', 'ඔ': 'o', 'ඇ': 'ae', 'ඈ': 'āe', 'ඓ': 'ai', 'ඖ': 'au',
};

const VOWEL_SIGNS: Record<string, string> = {
  'ා': 'ā', 'ි': 'i', 'ී': 'ī', 'ු': 'u', 'ූ': 'ū',
  'ෙ': 'e', 'ො': 'o', 'ෛ': 'ai', 'ෞ': 'au', 'ෘ': 'ṛ',
};

const VIRAMA = '\u0DCA'; // ්
const ANUSVARA = '\u0D82'; // ං
const VISARGA = '\u0D83'; // ඃ
const ZWJ = '\u200D';

/**
 * Transliterates Sinhala-script Pāḷi text into standard Roman IAST.
 */
export function sinhalaToIast(input: string): string {
  // Remove VRI page markers like |ප්0.0001||ම්0.0083||ව්0.0091| and markdown emphasis
  const cleaned = input
    .replace(/\|[පම්ව්]\u0DCA?\d+\.\d+\|/g, '')
    .replace(/\*\*/g, '')
    .replace(/^>\s*/gm, '')
    .replace(/<!--.*?-->/g, '');

  const chars = Array.from(cleaned);
  let out = '';
  let i = 0;

  while (i < chars.length) {
    const ch = chars[i];

    if (ch === ZWJ) {
      i++;
      continue;
    }

    if (INDEP_VOWELS[ch]) {
      out += INDEP_VOWELS[ch];
      i++;
      continue;
    }

    if (ch === ANUSVARA) {
      out += 'ṁ';
      i++;
      continue;
    }

    if (ch === VISARGA) {
      out += 'ḥ';
      i++;
      continue;
    }

    if (CONSONANTS[ch]) {
      const base = CONSONANTS[ch];
      const next = chars[i + 1];

      // Handle conjuncts joined by virama + ZWJ + ya/ra (e.g., ක්‍ය, ක්‍ර)
      if (next === VIRAMA) {
        out += base;
        i += 2;
        continue;
      }

      if (next && VOWEL_SIGNS[next]) {
        out += base + VOWEL_SIGNS[next];
        i += 2;
        continue;
      }

      // Inherent vowel 'a'
      out += base + 'a';
      i++;
      continue;
    }

    // Handle Sinhala quotation marks or pass punctuation through
    if (ch === '‘') {
      out += '‘';
    } else if (ch === '’') {
      out += '’';
    } else {
      out += ch;
    }
    i++;
  }

  return out
    .replace(/‘‘/g, '“')
    .replace(/’’/g, '”')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

export function cleanSinhalaDisplay(input: string): string {
  return input
    .replace(/\|[පම්ව්]\u0DCA?\d+\.\d+\|/g, '')
    .replace(/<!--.*?-->/g, '')
    .replace(/^>\s*/gm, '')
    .replace(/\*\*/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

export function extractVriRefs(input: string): string | undefined {
  const matches = input.match(/\|[පම්ව්]\u0DCA?\d+\.\d+\|/g);
  if (!matches || matches.length === 0) return undefined;
  const formatted = matches.map((m) =>
    m
      .replace(/\|/g, '')
      .replace('ප්', 'P.')
      .replace('ම්', 'M.')
      .replace('ව්', 'V.')
  );
  return `VRI ${Array.from(new Set(formatted)).join(' · ')}`;
}

function splitParagraphBlocks(lines: string[]): string[] {
  const blocks: string[] = [];
  let current: string[] = [];
  let isVerse = false;

  const flush = () => {
    if (current.length > 0) {
      blocks.push(current.join(isVerse ? '\n' : ' ').trim());
      current = [];
      isVerse = false;
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('<p ') || line.startsWith('<!--')) {
      flush();
      continue;
    }
    if (line.startsWith('>')) {
      const verseLine = line.replace(/^>\s?/, '').replace(/<!--.*?-->/g, '').trim();
      if (verseLine) {
        isVerse = true;
        current.push(verseLine);
      }
      continue;
    }
    current.push(line);
  }

  flush();
  return blocks.filter((b) => b.length > 0);
}

/**
 * Parses the uploaded VRI CST4 Sinhala markdown file for Phase 1 sections:
 * Bhikkhu Pātimokkha Mūla (Pubbakaraṇa, Nidānuddesa, Pārājikuddesa) and
 * Kaṅkhāvitaraṇī-aṭṭhakathā (Ganthārambha, Nidānavaṇṇanā, Pārājika 1-4).
 */
export function parseKankhavitaraniMarkdown(md: string): ParsedSourceSection {
  const lines = md.split(/\r?\n/);

  const sliceBetween = (startPattern: RegExp, endPattern: RegExp, fromIndex = 0): string[] => {
    const startIdx = lines.findIndex((l, idx) => idx >= fromIndex && startPattern.test(l));
    if (startIdx === -1) return [];
    const endIdx = lines.findIndex((l, idx) => idx > startIdx && endPattern.test(l));
    const slice = endIdx === -1 ? lines.slice(startIdx + 1) : lines.slice(startIdx + 1, endIdx);
    return splitParagraphBlocks(slice);
  };

  const bhikkhuStart = lines.findIndex((l) => /^## භික්ඛුපාතිමොක්ඛපාළි/.test(l));
  const atthakathaStart = lines.findIndex((l) => /^## කඞ්ඛාවිතරණී-අට්ඨකථා/.test(l));

  const pubbakiccaMula =
    bhikkhuStart >= 0
      ? sliceBetween(/^## භික්ඛුපාතිමොක්ඛපාළි/, /^### නිදානුද්දෙසො/, bhikkhuStart - 1)
      : [];

  const nidanuddesaMula =
    bhikkhuStart >= 0
      ? sliceBetween(/^### නිදානුද්දෙසො/, /^### පාරාජිකුද්දෙසො/, bhikkhuStart)
      : [];

  const parajikuddesaMula =
    bhikkhuStart >= 0
      ? sliceBetween(/^### පාරාජිකුද්දෙසො/, /^### සඞ්ඝාදිසෙසුද්දෙසො/, bhikkhuStart)
      : [];

  const gantharambha =
    atthakathaStart >= 0
      ? sliceBetween(/^#### ගන්ථාරම්භකථා/, /^## නිදානවණ්ණනා/, atthakathaStart)
      : [];

  const nidanavannana =
    atthakathaStart >= 0
      ? sliceBetween(/^## නිදානවණ්ණනා/, /^## පාරාජිකකණ්ඩො/, atthakathaStart)
      : [];

  const parajikaIntro =
    atthakathaStart >= 0
      ? sliceBetween(/^## පාරාජිකකණ්ඩො/, /^### 1\. පඨමපාරාජිකවණ්ණනා/, atthakathaStart)
      : [];

  const parajika1 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 1\. පඨමපාරාජිකවණ්ණනා/, /^### 2\. දුතියපාරාජිකවණ්ණනා/, atthakathaStart)
      : [];

  const parajika2 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 2\. දුතියපාරාජිකවණ්ණනා/, /^### 3\. තතියපාරාජිකවණ්ණනා/, atthakathaStart)
      : [];

  const parajika3 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 3\. තතියපාරාජිකවණ්ණනා/, /^### 4\. චතුත්ථපාරාජිකවණ්ණනා/, atthakathaStart)
      : [];

  const parajika4All =
    atthakathaStart >= 0
      ? sliceBetween(/^### 4\. චතුත්ථපාරාජිකවණ්ණනා/, /^## සඞ්ඝාදිසෙසකණ්ඩො/, atthakathaStart)
      : [];

  // Last paragraph of parajika4All is the closing Uddiṭṭhā kho āyasmanto cattāro pārājikā dhammā summary
  const parajika4 = parajika4All.length > 1 ? parajika4All.slice(0, -1) : parajika4All;
  const parajikaConclusion = parajika4All.length > 1 ? parajika4All.slice(-1) : [];

  const sanghadisesuddesaMula =
    bhikkhuStart >= 0
      ? sliceBetween(/^### සඞ්ඝාදිසෙසුද්දෙසො/, /^### අනියතුද්දෙසො/, bhikkhuStart)
      : [];

  const sanghadisesaIntro =
    atthakathaStart >= 0
      ? sliceBetween(/^## සඞ්ඝාදිසෙසකණ්ඩො/, /^### 1\. සුක්කවිස්සට්ඨිසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa1 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 1\. සුක්කවිස්සට්ඨිසික්ඛාපදවණ්ණනා/, /^### 2\. කායසංසග්ගසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa2 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 2\. කායසංසග්ගසික්ඛාපදවණ්ණනා/, /^### 3\. දුට්ඨුල්ලවාචාසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa3 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 3\. දුට්ඨුල්ලවාචාසික්ඛාපදවණ්ණනා/, /^### 4\. අත්තකාමසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa4 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 4\. අත්තකාමසික්ඛාපදවණ්ණනා/, /^### 5\. සඤ්චරිත්තසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa5 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 5\. සඤ්චරිත්තසික්ඛාපදවණ්ණනා/, /^### 6\. කුටිකාරසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa6 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 6\. කුටිකාරසික්ඛාපදවණ්ණනා/, /^### 7\. විහාරකාරසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa7 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 7\. විහාරකාරසික්ඛාපදවණ්ණනා/, /^### 8\. දුට්ඨදොසසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa8 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 8\. දුට්ඨදොසසික්ඛාපදවණ්ණනා/, /^### 9\. අඤ්ඤභාගියසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa9 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 9\. අඤ්ඤභාගියසික්ඛාපදවණ්ණනා/, /^### 10\. සඞ්ඝභෙදසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa10 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 10\. සඞ්ඝභෙදසික්ඛාපදවණ්ණනා/, /^### 11\. භෙදානුවත්තකසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa11 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 11\. භෙදානුවත්තකසික්ඛාපදවණ්ණනා/, /^### 12\. දුබ්බචසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa12 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 12\. දුබ්බචසික්ඛාපදවණ්ණනා/, /^### 13\. කුලදූසකසික්ඛාපදවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesa13 =
    atthakathaStart >= 0
      ? sliceBetween(/^### 13\. කුලදූසකසික්ඛාපදවණ්ණනා/, /^### නිගමනවණ්ණනා/, atthakathaStart)
      : [];

  const sanghadisesaConclusion =
    atthakathaStart >= 0
      ? sliceBetween(/^### නිගමනවණ්ණනා/, /^## අනියතකණ්ඩො/, atthakathaStart)
      : [];

  return {
    gantharambha,
    pubbakiccaMula,
    nidanuddesaMula,
    parajikuddesaMula,
    nidanavannana,
    parajikaIntro,
    parajika1,
    parajika2,
    parajika3,
    parajika4,
    parajikaConclusion,
    sanghadisesuddesaMula,
    sanghadisesaIntro,
    sanghadisesa1,
    sanghadisesa2,
    sanghadisesa3,
    sanghadisesa4,
    sanghadisesa5,
    sanghadisesa6,
    sanghadisesa7,
    sanghadisesa8,
    sanghadisesa9,
    sanghadisesa10,
    sanghadisesa11,
    sanghadisesa12,
    sanghadisesa13,
    sanghadisesaConclusion,
  };
}
