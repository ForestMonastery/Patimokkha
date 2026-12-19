export type DisplayMode = 'pali_sinhala' | 'sinhala_only';

export type SourceProvenance = 'vinaya_pali' | 'patimokkha_mula' | 'kankhavitarani';

export type ContentKind =
  | 'canon_story'
  | 'canon_pannatti'
  | 'canon_padabhajana'
  | 'mula'
  | 'verse'
  | 'commentary'
  | 'summary';

export interface TableBlock {
  caption: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface WordAnalysisItem {
  term: string;
  grammar: string;
  meaning: string;
}

export interface ImportantNote {
  source: string;
  detail: string;
  table?: TableBlock;
}

export interface VinayaParagraph {
  id: string;
  numberLabel: string;
  vriRef?: string;
  subtitle: string;
  subtopic?: string;
  kind: ContentKind;
  sourceType: SourceProvenance;
  paliCitation?: string;
  paliBoxLabel?: string;
  paliSinhala?: string;
  translation: string; // Supports - bullets, **bold**, ==ruling/exception/def/special:...==
  tables?: TableBlock[];
  wordAnalysis?: WordAnalysisItem[];
  samantapasadikaNotes?: ImportantNote[]; // Highlighted in Purple (Sp. සමන්තපාසාදිකා අට්ඨකථාව)
  canonExtraNotes?: ImportantNote[]; // Extra canonical details
}

export type PreceptTab = 'pali' | 'kankha' | 'saptadasakara';

export interface SaptadasakaraItem {
  index: number;
  akara: string;
  paliTerm?: string;
  detail: string;
  emphasis?: 'vipatti' | 'anga';
}

export interface SectionSubtitle {
  id: string;
  title: string;
  paliTitleSinhala: string;
  tabGroup?: 'pali' | 'kankha';
  paragraphIds: string[];
}

export interface VinayaSection {
  id: string;
  shortLabel: string;
  numberLabel: string;
  uddesaGroup?: 'nidana' | 'parajika' | 'sanghadisesa';
  preceptNumber?: number;
  navSubtitle?: string;
  title: string;
  paliTitleSinhala: string;
  overview: string;
  subtitles: SectionSubtitle[];
  paragraphs: VinayaParagraph[];
  saptadasakara?: SaptadasakaraItem[];
  saptadasakaraPali?: string;
}

export interface PlannedSectionItem {
  id: string;
  numberLabel: string;
  title: string;
  paliTitleSinhala: string;
  ruleCount: string;
  description: string;
}

export interface BookmarkEntry {
  paragraphId: string;
  sectionId: string;
  numberLabel: string;
  subtitle: string;
  createdAt: number;
}

export interface SearchResult {
  paragraph: VinayaParagraph;
  section: VinayaSection;
  matchedIn: string[];
  snippet: string;
  score: number;
}
