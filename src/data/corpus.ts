import type {
  PlannedSectionItem,
  SourceProvenance,
  VinayaParagraph,
  VinayaSection,
} from '../types/vinaya';
import {
  cleanSinhalaDisplay,
  extractVriRefs,
  parseKankhavitaraniMarkdown,
  type ParsedSourceSection,
} from '../utils/paliParser';
import { NIDANA_ENTRIES, NIDANA_SUBTITLES, type ParagraphTranslationEntry } from './nidana';
import { PARAJIKA1_ENTRIES, PARAJIKA1_SAPTADASAKARA, PARAJIKA1_SUBTITLES } from './parajika1';
import { PARAJIKA2_ENTRIES, PARAJIKA2_SAPTADASAKARA, PARAJIKA2_SUBTITLES } from './parajika2';
import { PARAJIKA3_ENTRIES, PARAJIKA3_SAPTADASAKARA, PARAJIKA3_SUBTITLES } from './parajika3';
import { PARAJIKA4_ENTRIES, PARAJIKA4_SAPTADASAKARA, PARAJIKA4_SUBTITLES } from './parajika4';

function inferSourceType(entry: ParagraphTranslationEntry): SourceProvenance {
  if (entry.sourceType === 'patimokkha_mula') return 'vinaya_pali';
  if (entry.sourceType) return entry.sourceType;
  if (
    entry.sourceGroup === 'nidanuddesaMula' ||
    entry.sourceGroup === 'parajikuddesaMula' ||
    entry.kind === 'canon_story' ||
    entry.kind === 'canon_pannatti' ||
    entry.kind === 'canon_padabhajana'
  ) {
    return 'vinaya_pali';
  }
  return 'kankhavitarani';
}

function buildParagraphs(
  entries: ParagraphTranslationEntry[],
  parsed: ParsedSourceSection
): VinayaParagraph[] {
  return entries.map((entry) => {
    let paliSinhala: string | undefined = entry.staticPaliSinhala;
    let vriRef: string | undefined;

    if (entry.sourceGroup !== undefined && entry.sourceIndex !== undefined) {
      const rawGroup = parsed[entry.sourceGroup] || [];
      const rawSinhala = rawGroup[entry.sourceIndex] || '';
      if (!paliSinhala && rawSinhala) {
        paliSinhala = cleanSinhalaDisplay(rawSinhala);
      }
      vriRef = extractVriRefs(rawSinhala);
    }

    const sourceType = inferSourceType(entry);
    const defaultBoxLabel = entry.paliBoxLabel || 'පාළි පාඨය';

    return {
      id: entry.id,
      numberLabel: entry.numberLabel,
      vriRef,
      subtitle: entry.subtitle,
      subtopic: entry.subtopic,
      kind: entry.kind,
      sourceType,
      paliCitation: entry.paliCitation,
      paliBoxLabel: defaultBoxLabel,
      paliSinhala,
      translation: entry.translation,
      tables: entry.tables,
      wordAnalysis: entry.wordAnalysis,
      samantapasadikaNotes: entry.samantapasadikaNotes,
      canonExtraNotes: entry.canonExtraNotes,
    };
  });
}

export function buildPhase1Corpus(markdownSource: string): VinayaSection[] {
  const parsed = parseKankhavitaraniMarkdown(markdownSource);

  const p1SaptadasakaraPali = [parsed.parajika1[26], parsed.parajika1[27]]
    .filter(Boolean)
    .map((block) => cleanSinhalaDisplay(block))
    .join('\n\n');

  const p2SaptadasakaraPali = parsed.parajika2[10]
    ? cleanSinhalaDisplay(parsed.parajika2[10])
    : '';

  const p3SaptadasakaraPali = parsed.parajika3[4]
    ? cleanSinhalaDisplay(parsed.parajika3[4])
    : '';

  const p4SaptadasakaraPali = parsed.parajika4[1]
    ? cleanSinhalaDisplay(parsed.parajika4[1])
    : '';

  return [
    {
      id: 'nidana',
      shortLabel: 'නිදානුද්දෙසො',
      numberLabel: 'නිදානුද්දෙසො',
      uddesaGroup: 'nidana',
      navSubtitle: 'පාතිමොක්ඛයේ නිදානය — කඞ්ඛාවිතරණී අනුව',
      title: 'නිදානුද්දෙසො හා නිදානවණ්ණනා',
      paliTitleSinhala: 'ගන්ථාරම්භකථා · නිදානුද්දෙසො · නිදානවණ්ණනා',
      overview:
        'කඞ්ඛාවිතරණී අටුවාවෙහි ආරම්භක ගාථා 6, පාතිමොක්ඛ නිරුක්තිය, නිදානුද්දෙස පාළිය, එකොළොස් විපත්ති සීමා හා අට නිමිති, අබද්ධසීමා, සභාගාපත්ති සංශෝධනය, 21 වර්ජනීය පුද්ගලයෝ, නවවිධ උපෝසථ, ඡන්දදාන හා ‘යාවතතියං අනුසාවිතං’ අවසාන විනිශ්චය ඇතුළු සම්පූර්ණ නිදාන වර්ණනාව මෙහි ඇතුළත් ය.',
      subtitles: NIDANA_SUBTITLES,
      paragraphs: buildParagraphs(NIDANA_ENTRIES, parsed),
    },
    {
      id: 'parajika-1',
      shortLabel: 'පාරාජිකා 1',
      numberLabel: 'පාරාජිකුද්දෙසො · ශික්ෂාපද 1 / 227',
      uddesaGroup: 'parajika',
      preceptNumber: 1,
      navSubtitle: 'මෙථුනධම්ම සික්ඛාපදය',
      title: 'පඨම පාරාජිකය — මෙථුනධම්ම සික්ඛාපදය',
      paliTitleSinhala: '1. පඨමපාරාජිකං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'සුදින්න, මක්කටී හා වජ්ජිපුත්තක කථාවස්තු, මූල-අනුප්‍රඥප්ති පැනවීම් හා පදභාජනය ද; කඞ්ඛාවිතරණී හා සමන්තපාසාදිකා (Sp.) විවරණ ද; සප්තදසාකාරය ද අංශ තුනෙන් අධ්‍යයනය කළ හැකි ය.',
      subtitles: PARAJIKA1_SUBTITLES,
      paragraphs: buildParagraphs(PARAJIKA1_ENTRIES, parsed),
      saptadasakara: PARAJIKA1_SAPTADASAKARA,
      saptadasakaraPali: p1SaptadasakaraPali || undefined,
    },
    {
      id: 'parajika-2',
      shortLabel: 'පාරාජිකා 2',
      numberLabel: 'පාරාජිකුද්දෙසො · ශික්ෂාපද 2 / 227',
      uddesaGroup: 'parajika',
      preceptNumber: 2,
      navSubtitle: 'අදින්නාදාන සික්ඛාපදය',
      title: 'දුතිය පාරාජිකය — අදින්නාදාන සික්ඛාපදය',
      paliTitleSinhala: '2. දුතියපාරාජිකං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'ධනිය තෙරුන්ගේ හා ඡබ්බග්ගිය කථාවස්තු, “ගාමා වා අරඤ්ඤා වා” අනුප්‍රඥප්තිය හා පදභාජනය ද; ලෙඩ්ඩුපාත සීමා, පස්විසි අවහාර හා පඤ්චමාසක අටුවා විනිශ්චය ද; සප්තදසාකාරය ද අංශ තුනෙන් අධ්‍යයනය කළ හැකි ය.',
      subtitles: PARAJIKA2_SUBTITLES,
      paragraphs: buildParagraphs(PARAJIKA2_ENTRIES, parsed),
      saptadasakara: PARAJIKA2_SAPTADASAKARA,
      saptadasakaraPali: p2SaptadasakaraPali || undefined,
    },
    {
      id: 'parajika-3',
      shortLabel: 'පාරාජිකා 3',
      numberLabel: 'පාරාජිකුද්දෙසො · ශික්ෂාපද 3 / 227',
      uddesaGroup: 'parajika',
      preceptNumber: 3,
      navSubtitle: 'මනුස්සවිග්ගහ සික්ඛාපදය',
      title: 'තතිය පාරාජිකය — මනුස්සවිග්ගහ සික්ඛාපදය',
      paliTitleSinhala: '3. තතියපාරාජිකං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'මිගලණ්ඩික හා ඡබ්බග්ගිය කථාවස්තු, ආනාපානසති දේශනාව, මූල-අනුප්‍රඥප්ති හා පදභාජනය ද; සය වැදෑරුම් ප්‍රාණඝාත ප්‍රයෝග හා ආණත්ති නියාමක 6 ද; සප්තදසාකාරය ද අංශ තුනෙන් අධ්‍යයනය කළ හැකි ය.',
      subtitles: PARAJIKA3_SUBTITLES,
      paragraphs: buildParagraphs(PARAJIKA3_ENTRIES, parsed),
      saptadasakara: PARAJIKA3_SAPTADASAKARA,
      saptadasakaraPali: p3SaptadasakaraPali || undefined,
    },
    {
      id: 'parajika-4',
      shortLabel: 'පාරාජිකා 4',
      numberLabel: 'පාරාජිකුද්දෙසො · ශික්ෂාපද 4 / 227',
      uddesaGroup: 'parajika',
      preceptNumber: 4,
      navSubtitle: 'උත්තරිමනුස්සධම්ම සික්ඛාපදය',
      title: 'චතුත්ථ පාරාජිකය — උත්තරිමනුස්සධම්ම සික්ඛාපදය',
      paliTitleSinhala: '4. චතුත්ථපාරාජිකං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'වග්ගුමුදාතීරිය හා අධිමාන කථාවස්තු, “අඤ්ඤත්‍ර අධිමානා” අනුප්‍රඥප්තිය හා දස උත්තරිමනුස්සධම්ම ද; විසුද්ධාපෙක්ඛ හා චතුවීසති පාරාජිකා විවරණය ද; සප්තදසාකාරය ද අංශ තුනෙන් අධ්‍යයනය කළ හැකි ය.',
      subtitles: PARAJIKA4_SUBTITLES,
      paragraphs: buildParagraphs(PARAJIKA4_ENTRIES, parsed),
      saptadasakara: PARAJIKA4_SAPTADASAKARA,
      saptadasakaraPali: p4SaptadasakaraPali || undefined,
    },
  ];
}

export const PLANNED_VINAYA_EXPANSION: PlannedSectionItem[] = [
  {
    id: 'plan-sanghadisesa',
    numberLabel: 'පාරාජිකා පොත · 02',
    title: 'සඞ්ඝාදිසෙස කණ්ඩය',
    paliTitleSinhala: 'සඞ්ඝාදිසෙසුද්දෙසො',
    ruleCount: 'සික්ඛාපද 13',
    description: 'සංඝයා ඇසුරෙන් පිරිසිදු වන (පරිවාස, මානත්ත හා අබ්භාන කර්ම) ඇවැත් 13.',
  },
  {
    id: 'plan-aniyata',
    numberLabel: 'පාරාජිකා පොත · 03',
    title: 'අනියත කණ්ඩය',
    paliTitleSinhala: 'අනියතුද්දෙසො',
    ruleCount: 'සික්ඛාපද 2',
    description: 'සද්ධෙය්‍යවචසා උපාසිකාවකගේ වචනය අනුව පාරාජිකා, සංඝාදිසේස හෝ පාචිත්තිය තීරණය වන නීති 2.',
  },
  {
    id: 'plan-nissaggiya',
    numberLabel: 'පාරාජිකා පොත · 04',
    title: 'නිස්සග්ගිය පාචිත්තිය කණ්ඩය',
    paliTitleSinhala: 'කථින · කෝසිය · පත්ත වග්ග 3',
    ruleCount: 'සික්ඛාපද 30',
    description: 'අත්හැරිය යුතු වස්තු සහිත වග්ග 3 හි නිස්සජ්ජනීය පාචිත්තිය නීති 30.',
  },
  {
    id: 'plan-pacittiya',
    numberLabel: 'පාචිත්තිය පොත · 01',
    title: 'සුද්ධ පාචිත්තිය කණ්ඩය',
    paliTitleSinhala: 'මුසාවාද · භූතගාම ආදී වග්ග 9',
    ruleCount: 'සික්ඛාපද 92',
    description: 'දෙසිය යුතු සුද්ධ පාචිත්තිය සික්ඛාපද 92.',
  },
  {
    id: 'plan-patidesaniya',
    numberLabel: 'පාචිත්තිය පොත · 02',
    title: 'පාටිදෙසනීය කණ්ඩය',
    paliTitleSinhala: 'පාටිදෙසනීයුද්දෙසො',
    ruleCount: 'සික්ඛාපද 4',
    description: 'වෙන ම ප්‍රතිදේශනා කළ යුතු ඇවැත් 4.',
  },
  {
    id: 'plan-sekhiya',
    numberLabel: 'පාචිත්තිය පොත · 03',
    title: 'සෙඛිය කණ්ඩය',
    paliTitleSinhala: 'පරිමණ්ඩල · උජ්ජග්ඝික ආදී වග්ග 7',
    ruleCount: 'සික්ඛාපද 75',
    description: 'භික්ෂු ආකල්ප හා විනය පුහුණු සෙඛිය ධර්ම 75.',
  },
  {
    id: 'plan-adhikarana',
    numberLabel: 'පාචිත්තිය පොත · 04',
    title: 'අධිකරණසමථ කණ්ඩය',
    paliTitleSinhala: 'සත්ත අධිකරණසමථා',
    ruleCount: 'සමථ 7',
    description: 'සිව් වැදෑරුම් අධිකරණ සංසිඳවීමේ ක්‍රම 7.',
  },
];
