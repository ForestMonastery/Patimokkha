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
import {
  SG1_ENTRIES,
  SG1_SAPTADASAKARA,
  SG1_SUBTITLES,
  SG2_ENTRIES,
  SG2_SAPTADASAKARA,
  SG2_SUBTITLES,
  SG3_ENTRIES,
  SG3_SAPTADASAKARA,
  SG3_SUBTITLES,
  SG4_ENTRIES,
  SG4_SAPTADASAKARA,
  SG4_SUBTITLES,
} from './sanghadisesa1_4';
import {
  SG5_ENTRIES,
  SG5_SAPTADASAKARA,
  SG5_SUBTITLES,
  SG6_ENTRIES,
  SG6_SAPTADASAKARA,
  SG6_SUBTITLES,
  SG7_ENTRIES,
  SG7_SAPTADASAKARA,
  SG7_SUBTITLES,
  SG8_ENTRIES,
  SG8_SAPTADASAKARA,
  SG8_SUBTITLES,
  SG9_ENTRIES,
  SG9_SAPTADASAKARA,
  SG9_SUBTITLES,
} from './sanghadisesa5_9';
import {
  SG10_ENTRIES,
  SG10_SAPTADASAKARA,
  SG10_SUBTITLES,
  SG11_ENTRIES,
  SG11_SAPTADASAKARA,
  SG11_SUBTITLES,
  SG12_ENTRIES,
  SG12_SAPTADASAKARA,
  SG12_SUBTITLES,
  SG13_ENTRIES,
  SG13_SAPTADASAKARA,
  SG13_SUBTITLES,
} from './sanghadisesa10_13';

function inferSourceType(entry: ParagraphTranslationEntry): SourceProvenance {
  if (entry.sourceType === 'patimokkha_mula') return 'vinaya_pali';
  if (entry.sourceType) return entry.sourceType;
  if (
    entry.sourceGroup === 'nidanuddesaMula' ||
    entry.sourceGroup === 'parajikuddesaMula' ||
    entry.sourceGroup === 'sanghadisesuddesaMula' ||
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
      let rawSinhala = rawGroup[entry.sourceIndex] || '';
      if (entry.id === 'sg13-4' && rawGroup[2]) {
        rawSinhala = [rawSinhala, rawGroup[2]].filter(Boolean).join('\n\n');
      }
      if (!paliSinhala && rawSinhala) {
        paliSinhala = cleanSinhalaDisplay(rawSinhala);
        if (entry.id === 'sg5-3') {
          paliSinhala = `සීලවිපත්ති, යෙසු සඤ්චරිත්තං සමාපජ්ජති, තෙසං මනුස්සජාතිකතා, න නාලංවචනීයතා, ${paliSinhala}`;
        }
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

  const sg1SaptadasakaraPali = parsed.sanghadisesa1[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa1[1])
    : '';
  const sg2SaptadasakaraPali = parsed.sanghadisesa2[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa2[1])
    : '';
  const sg3SaptadasakaraPali = parsed.sanghadisesa3[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa3[1])
    : '';
  const sg4SaptadasakaraPali = parsed.sanghadisesa4[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa4[1])
    : '';
  const sg5SaptadasakaraPali = parsed.sanghadisesa5[2]
    ? `සීලවිපත්ති, යෙසු සඤ්චරිත්තං සමාපජ්ජති, තෙසං මනුස්සජාතිකතා, න නාලංවචනීයතා, ${cleanSinhalaDisplay(parsed.sanghadisesa5[2])}`
    : '';
  const sg6SaptadasakaraPali = parsed.sanghadisesa6[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa6[1])
    : '';
  const sg7SaptadasakaraPali = parsed.sanghadisesa7[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa7[1])
    : '';
  const sg8SaptadasakaraPali = parsed.sanghadisesa8[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa8[1])
    : '';
  const sg9SaptadasakaraPali = parsed.sanghadisesa9[0]
    ? cleanSinhalaDisplay(parsed.sanghadisesa9[0])
    : '';
  const sg10SaptadasakaraPali = parsed.sanghadisesa10[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa10[1])
    : '';
  const sg11SaptadasakaraPali = parsed.sanghadisesa11[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa11[1])
    : '';
  const sg12SaptadasakaraPali = parsed.sanghadisesa12[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa12[1])
    : '';
  const sg13SaptadasakaraPali = parsed.sanghadisesa13[1]
    ? cleanSinhalaDisplay(parsed.sanghadisesa13[1])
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
    {
      id: 'sanghadisesa-1',
      shortLabel: 'සං. 1',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 1 / 13',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 1,
      navSubtitle: 'සුක්කවිස්සට්ඨි සික්ඛාපදය',
      title: 'පඨම සඞ්ඝාදිසෙසය — සුක්කවිස්සට්ඨි සික්ඛාපදය',
      paliTitleSinhala: '1. සුක්කවිස්සට්ඨිසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'සඞ්ඝාදිසෙසුද්දෙස ආරම්භය, සෙය්‍යසක තෙරුන්ගේ කථාවස්තුව, “අඤ්ඤත්‍ර සුපිනන්තා” අනුපඤ්ඤත්තිය, දසවිධ ශුක්‍ර හා දකසොත විනිශ්චය (Sp.), සංඝාදිසේස ආපත්ති 2,000 සැදෙන ආකාරය, සඞ්ඝාදිසෙස නිරුක්තිය සහ සප්තදසාකාරය අංශ තුනෙන් අධ්‍යයනය කළ හැකි ය.',
      subtitles: SG1_SUBTITLES,
      paragraphs: buildParagraphs(SG1_ENTRIES, parsed),
      saptadasakara: SG1_SAPTADASAKARA,
      saptadasakaraPali: sg1SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-2',
      shortLabel: 'සං. 2',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 2 / 13',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 2,
      navSubtitle: 'කායසංසග්ග සික්ඛාපදය',
      title: 'දුතිය සඞ්ඝාදිසෙසය — කායසංසග්ග සික්ඛාපදය',
      paliTitleSinhala: '2. කායසංසග්ගසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'උදායි තෙරුන්ගේ කථාවස්තුව, “සද්ධිං කායසංසග්ගං” පැනවීම, සත් වැදෑරුම් ස්පර්ශ වස්තු චක්‍රය, පටිපීළන-වස්ත්‍රාන්තරිත හා වේග විනිශ්චය (Sp.) සහ සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG2_SUBTITLES,
      paragraphs: buildParagraphs(SG2_ENTRIES, parsed),
      saptadasakara: SG2_SAPTADASAKARA,
      saptadasakaraPali: sg2SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-3',
      shortLabel: 'සං. 3',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 3 / 13',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 3,
      navSubtitle: 'දුට්ඨුල්ලවාචා සික්ඛාපදය',
      title: 'තතිය සඞ්ඝාදිසෙසය — දුට්ඨුල්ලවාචා සික්ඛාපදය',
      paliTitleSinhala: '3. දුට්ඨුල්ලවාචාසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'උදායි තෙරුන්ගේ දුෂ්ටුල වචන කථාවස්තුව, ඡක්ඛත්තුං වචන පරියාය, ප්‍රශංසා-ගර්හා-යාචනා ආදී භාෂණ වස්තු හා වචසො ද්වාරය අනුව ආපත්ති විභාගය සහ සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG3_SUBTITLES,
      paragraphs: buildParagraphs(SG3_ENTRIES, parsed),
      saptadasakara: SG3_SAPTADASAKARA,
      saptadasakaraPali: sg3SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-4',
      shortLabel: 'සං. 4',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 4 / 13',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 4,
      navSubtitle: 'අත්තකාමපාරිචරිය සික්ඛාපදය',
      title: 'චතුත්ථ සඞ්ඝාදිසෙසය — අත්තකාමපාරිචරිය සික්ඛාපදය',
      paliTitleSinhala: '4. අත්තකාමපාරිචරියසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'උදායි තෙරුන් කුලුපග භික්ෂුණියකගේ නිවසේ දී කළ කථාවස්තුව, සද්ධම්ම (මෛථුන ධර්ම) ප්‍රතිලාභ පරිචරියාවෙන් ඉල්ලීමේ ආපත්ති විභාගය හා සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG4_SUBTITLES,
      paragraphs: buildParagraphs(SG4_ENTRIES, parsed),
      saptadasakara: SG4_SAPTADASAKARA,
      saptadasakaraPali: sg4SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-5',
      shortLabel: 'සං. 5',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 5 / 13',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 5,
      navSubtitle: 'සඤ්චරිත්ත සික්ඛාපදය',
      title: 'පඤ්චම සඞ්ඝාදිසෙසය — සඤ්චරිත්ත සික්ඛාපදය',
      paliTitleSinhala: '5. සඤ්චරිත්තසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'උදායි තෙරුන් කපුකම් කළ කථාවස්තුව, ස්ථිර විවාහ හා තාවකාලික සංවාස දූත මෙහෙවර, පටිග්ගණ්හන-වීමංසන-පච්චාහරණ අංග 3 හා ඡසමුට්ඨානය සහ සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG5_SUBTITLES,
      paragraphs: buildParagraphs(SG5_ENTRIES, parsed),
      saptadasakara: SG5_SAPTADASAKARA,
      saptadasakaraPali: sg5SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-6',
      shortLabel: 'සං. 6',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 6 / 13',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 6,
      navSubtitle: 'කුටිකාර සික්ඛාපදය',
      title: 'ඡට්ඨ සඞ්ඝාදිසෙසය — කුටිකාර සික්ඛාපදය',
      paliTitleSinhala: '6. කුටිකාරසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'ආළවි භික්ෂූන්ගේ කථාවස්තුව, සුගත විදත්ති 12×7 ප්‍රමාණය, වත්ථුදෙසනා විනය කර්මය, මැටි පිඬ අනුව දුක්කට හා උභයවිපන්න සංඝාදිසේස 2 ක් වීමේ විනිශ්චය සහ සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG6_SUBTITLES,
      paragraphs: buildParagraphs(SG6_ENTRIES, parsed),
      saptadasakara: SG6_SAPTADASAKARA,
      saptadasakaraPali: sg6SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-7',
      shortLabel: 'සං. 7',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 7 / 13',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 7,
      navSubtitle: 'විහාරකාර සික්ඛාපදය',
      title: 'සත්තම සඞ්ඝාදිසෙසය — විහාරකාර සික්ඛාපදය',
      paliTitleSinhala: '7. විහාරකාරසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'ඡන්න තෙරුන්ගේ චේතියරුක්ඛ කථාවස්තුව, සස්සාමික මහල්ලක විහාරයේ වත්ථුදෙසනාව හා උපචාර පරික්ඛේපය, කුටිකාරයෙන් වෙනස් වන කරුණු 3 සහ සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG7_SUBTITLES,
      paragraphs: buildParagraphs(SG7_ENTRIES, parsed),
      saptadasakara: SG7_SAPTADASAKARA,
      saptadasakaraPali: sg7SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-8',
      shortLabel: 'සං. 8',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 8 / 13',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 8,
      navSubtitle: 'දුට්ඨදොස සික්ඛාපදය',
      title: 'අට්ඨම සඞ්ඝාදිසෙසය — දුට්ඨදොස සික්ඛාපදය',
      paliTitleSinhala: '8. දුට්ඨදොසසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'මෙත්තිය-භූමජක භික්ෂූන් දබ්බ මල්ලපුත්ත තෙරුන්ට අභූත පාරාජිකා චෝදනා කළ කථාවස්තුව, අමූලක පාරාජිකා ධමන චක්‍රය, ඔකාස-චෝදනා විනිශ්චය සහ සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG8_SUBTITLES,
      paragraphs: buildParagraphs(SG8_ENTRIES, parsed),
      saptadasakara: SG8_SAPTADASAKARA,
      saptadasakaraPali: sg8SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-9',
      shortLabel: 'සං. 9',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 9 / 13',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 9,
      navSubtitle: 'අඤ්ඤභාගිය සික්ඛාපදය',
      title: 'නවම සඞ්ඝාදිසෙසය — අඤ්ඤභාගිය සික්ඛාපදය',
      paliTitleSinhala: '9. අඤ්ඤභාගියසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'කිසිදු සම්බන්ධයක් නැති වෙනත් කරුණකින් (අඤ්ඤභාගිය ලෙස ලෙසක් ගෙන) පාරාජිකා චෝදනා කිරීමේ මෙත්තිය-භූමජක කථාවස්තුව, ලෙස කප්ප 10 සහ සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG9_SUBTITLES,
      paragraphs: buildParagraphs(SG9_ENTRIES, parsed),
      saptadasakara: SG9_SAPTADASAKARA,
      saptadasakaraPali: sg9SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-10',
      shortLabel: 'සං. 10',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 10 / 13 (යාවතතියක 1)',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 10,
      navSubtitle: 'සඞ්ඝභෙද සික්ඛාපදය',
      title: 'දසම සඞ්ඝාදිසෙසය — සඞ්ඝභෙද සික්ඛාපදය',
      paliTitleSinhala: '10. සඞ්ඝභෙදසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'දේවදත්ත තෙරුන්ගේ පඤ්චවත්ථු යාචනාව හා සංඝභේද කථාවස්තුව, වචෝභේදයේ සිට සමනුභාසන තෙවන කර්මවාචාවේ “ය්‍ය” අක්ෂරය දක්වා ආපත්ති පිළිවෙළ සහ සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG10_SUBTITLES,
      paragraphs: buildParagraphs(SG10_ENTRIES, parsed),
      saptadasakara: SG10_SAPTADASAKARA,
      saptadasakaraPali: sg10SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-11',
      shortLabel: 'සං. 11',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 11 / 13 (යාවතතියක 2)',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 11,
      navSubtitle: 'භෙදානුවත්තක සික්ඛාපදය',
      title: 'එකාදසම සඞ්ඝාදිසෙසය — භෙදානුවත්තක සික්ඛාපදය',
      paliTitleSinhala: '11. භෙදානුවත්තකසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'කොකාලිකාදී සිවුවනක් භික්ෂූන් දේවදත්තයන්ගේ පක්ෂය අනුමත කළ කථාවස්තුව, වග්ගවාදක බව හා එක්ව ම සමනුභාසන කළ හැකි වීමේ විනිශ්චය සහ සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG11_SUBTITLES,
      paragraphs: buildParagraphs(SG11_ENTRIES, parsed),
      saptadasakara: SG11_SAPTADASAKARA,
      saptadasakaraPali: sg11SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-12',
      shortLabel: 'සං. 12',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 12 / 13 (යාවතතියක 3)',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 12,
      navSubtitle: 'දුබ්බච සික්ඛාපදය',
      title: 'ද්වාදසම සඞ්ඝාදිසෙසය — දුබ්බච සික්ඛාපදය',
      paliTitleSinhala: '12. දුබ්බචසික්ඛාපදං · කථාවස්තුව · කඞ්ඛාවිතරණී · සප්තදසාකාරය',
      overview:
        'ඡන්න තෙරුන් සැහැල්ලු ධර්ම පිළිගැනීම ප්‍රතික්ෂේප කළ කථාවස්තුව, සහධම්මික චෝදනාව හා උදෙසා සිටි ශික්ෂාපද පිළිබඳ දුර්වච බවේ සමනුභාසන විනිශ්චය සහ සප්තදසාකාරය මෙහි ඇතුළත් ය.',
      subtitles: SG12_SUBTITLES,
      paragraphs: buildParagraphs(SG12_ENTRIES, parsed),
      saptadasakara: SG12_SAPTADASAKARA,
      saptadasakaraPali: sg12SaptadasakaraPali || undefined,
    },
    {
      id: 'sanghadisesa-13',
      shortLabel: 'සං. 13',
      numberLabel: 'සඞ්ඝාදිසෙසුද්දෙසො · ශික්ෂාපද 13 / 13 (යාවතතියක 4) හා නිගමනය',
      uddesaGroup: 'sanghadisesa',
      preceptNumber: 13,
      navSubtitle: 'කුලදූසක සික්ඛාපදය හා නිගමනවණ්ණනා',
      title: 'තෙරසම සඞ්ඝාදිසෙසය — කුලදූසක සික්ඛාපදය හා නිගමනය',
      paliTitleSinhala: '13. කුලදූසකසික්ඛාපදං · සඞ්ඝාදිසෙස නිගමනය · නිගමනවණ්ණනා',
      overview:
        'අස්සජි-පුනබ්බසුක භික්ෂූන්ගේ කුලදූෂණ හා අගති චෝදනා කථාවස්තුව, තෙළෙස් සංඝාදිසේස උද්දේස නිගමනය, ජානං පටිච්ඡාදන ලක්ෂණ 10, ත්‍රිවිධ පරිවාසය, ඡාරත්ත මානත්තය හා වීසතිගණ අබ්භාන කර්මය මෙහි ඇතුළත් ය.',
      subtitles: SG13_SUBTITLES,
      paragraphs: buildParagraphs(SG13_ENTRIES, parsed),
      saptadasakara: SG13_SAPTADASAKARA,
      saptadasakaraPali: sg13SaptadasakaraPali || undefined,
    },
  ];
}

export const PLANNED_VINAYA_EXPANSION: PlannedSectionItem[] = [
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
