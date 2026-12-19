import React from 'react';
import { normalizeTextForSearch } from '../utils/formatText';

interface FormattedTextProps {
  text: string;
  showHighlights?: boolean;
  searchHighlight?: string;
  className?: string;
  inlineOnly?: boolean;
}

function renderHighlightedQuery(plain: string, query?: string): React.ReactNode {
  if (!query || !query.trim()) return plain;
  const q = query.trim();
  const normPlain = normalizeTextForSearch(plain);
  const normQ = normalizeTextForSearch(q);
  if (!normQ) return plain;

  const parts: React.ReactNode[] = [];
  let cursor = 0;
  let idx = normPlain.indexOf(normQ, cursor);
  let keyCounter = 0;

  while (idx !== -1) {
    if (idx > cursor) {
      parts.push(plain.slice(cursor, idx));
    }
    const matchEnd = Math.min(plain.length, idx + q.length);
    parts.push(
      <mark
        key={`q-${keyCounter++}`}
        className="bg-amber-300/65 dark:bg-amber-500/35 text-inherit px-0.5 rounded-[2px]"
      >
        {plain.slice(idx, matchEnd)}
      </mark>
    );
    cursor = matchEnd;
    idx = normPlain.indexOf(normQ, cursor);
  }
  if (cursor < plain.length) {
    parts.push(plain.slice(cursor));
  }
  return parts.length > 0 ? parts : plain;
}

const APATTI_CANDIDATE_REGEX =
  /(?:නිස්සග්ගිය\s+)?පාචිත්තිය(?:ය|යං|යක්|යකි|ාපත්ති(?:ය|යට)?|:)?|(?:සංඝාදිසේස|සඞ්ඝාදිසෙස)(?:ය|යං|යක්|යකි|:)?|ථුල්ලච්චය(?:ය|ං|ස්ස|යක්|යකි|යෙන්|ාපත්ති(?:ය|යට)?|:)?|දුක්කට(?:ය|යං|ස්ස|යක්|යකි|යෙන්|ාපත්ති(?:ය|යට)?|:)?|දුබ්භාසිත(?:ය|යං|යක්|:)?|අනාපත්ති(?:ය|යං|යක්|ක|:)?|පාරාජිකා(?:පත්ති(?:ය|යට|යෙන්)?|වක්|වකට|වට|ව|:)?|පාරාජිකො/g;

const SINHALA_CHAR_REGEX = /[\u0D80-\u0DFF]/;
const PARAJIKA_PREFIX_EXCLUDE =
  /(?:පළමු|පඨම|දෙවන|දුතිය|තෙවන|තතිය|සිවුවන|චතුත්ථ|චතුවීසති|පාළි|පුද්ගල|භික්ෂුණී|අනුලොම|සතර|\d+\s*(?:වන|වැනි)|වැනි|වන)\s*$/;
const PARAJIKA_SUFFIX_EXCLUDE =
  /^[\s\u00A0]*(?:\(|වස්තු|ශික්ෂාපද|සික්ඛාපද|ධර්ම|කථා|පාලි|පාළි|වණ්ණනා|සංග්‍රහ|සටහන|වග|සමුට්ඨාන|නිගමනය|නොව|නොවේ|නොවුණ|ඇවැතින්|\d)/;
const PACITTIYA_SUFFIX_EXCLUDE =
  /^[\s\u00A0]*(?:\d|පොත|කණ්ඩ|සික්ඛාපද|ශික්ෂාපද|වන)/;
const SANGHADISESA_PREFIX_EXCLUDE =
  /(?:පළමු|පඨම|දෙවන|දුතිය|තෙවන|තුන්වන|තතිය|සිවුවන|චතුත්ථ|පස්වන|සයවන|සත්වන|අටවන|නවවන|දසවන|එකොළොස්වන|දොළොස්වන|තෙළෙස්වන|තෙළෙස්|යාවතතියක|සියලු|මුල්|\d+\s*(?:වන|වැනි)|වැනි|වන)\s*$/;
const SANGHADISESA_SUFFIX_EXCLUDE =
  /^[\s\u00A0]*(?:කණ්ඩ|උද්දෙස|විභඞ්ග|සික්ඛාපද|ශික්ෂාපද|ධර්ම(?:යෝ)?|නිගමනය|නොවේ|නොව|නොවුණ|ඇවැතින්|ආපන්නයන්ට|\d+\s*ක්\s*නොව)/;
const ANAPATTI_SUFFIX_EXCLUDE = /^[\s\u00A0]*(?:සීමා|විනිශ්චය|ප්‍රභේද)/;

function getApattiClass(
  matched: string,
  before: string,
  after: string
): string | null {
  if (after.length > 0 && SINHALA_CHAR_REGEX.test(after[0])) {
    return null;
  }
  if (matched.startsWith('අනාපත්ති')) {
    return ANAPATTI_SUFFIX_EXCLUDE.test(after) ? null : 'hl-anapatti';
  }
  if (matched.startsWith('පාරාජික')) {
    if (PARAJIKA_PREFIX_EXCLUDE.test(before) || PARAJIKA_SUFFIX_EXCLUDE.test(after)) {
      return null;
    }
    return 'hl-parajika';
  }
  if (matched.startsWith('සංඝාදිසේස') || matched.startsWith('සඞ්ඝාදිසෙස')) {
    if (
      SANGHADISESA_PREFIX_EXCLUDE.test(before) ||
      SANGHADISESA_SUFFIX_EXCLUDE.test(after)
    ) {
      return null;
    }
    return 'hl-sanghadisesa';
  }
  if (matched.startsWith('ථුල්ලච්චය')) {
    return 'hl-thullaccaya';
  }
  if (matched.includes('පාචිත්තිය')) {
    return PACITTIYA_SUFFIX_EXCLUDE.test(after) ? null : 'hl-pacittiya';
  }
  if (matched.startsWith('දුක්කට') || matched.startsWith('දුබ්භාසිත')) {
    return 'hl-dukkata';
  }
  return null;
}

function renderApattiAutoWords(
  plain: string,
  showHighlights: boolean,
  searchHighlight: string | undefined,
  keyPrefix: string
): React.ReactNode {
  if (!showHighlights) {
    return renderHighlightedQuery(plain, searchHighlight);
  }

  APATTI_CANDIDATE_REGEX.lastIndex = 0;
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  let idxCounter = 0;

  while ((match = APATTI_CANDIDATE_REGEX.exec(plain)) !== null) {
    const start = match.index;
    const matched = match[0];
    const end = start + matched.length;
    const before = plain.slice(0, start);
    const after = plain.slice(end);
    const cls = getApattiClass(matched, before, after);
    if (!cls) continue;

    if (start > cursor) {
      parts.push(
        <React.Fragment key={`${keyPrefix}-t-${idxCounter++}`}>
          {renderHighlightedQuery(plain.slice(cursor, start), searchHighlight)}
        </React.Fragment>
      );
    }
    parts.push(
      <mark key={`${keyPrefix}-a-${idxCounter++}`} className={cls}>
        {renderHighlightedQuery(matched, searchHighlight)}
      </mark>
    );
    cursor = end;
  }

  if (parts.length === 0) {
    return renderHighlightedQuery(plain, searchHighlight);
  }

  if (cursor < plain.length) {
    parts.push(
      <React.Fragment key={`${keyPrefix}-t-${idxCounter++}`}>
        {renderHighlightedQuery(plain.slice(cursor), searchHighlight)}
      </React.Fragment>
    );
  }
  return parts;
}

function renderInlineBoldItalic(
  segment: string,
  showHighlights: boolean,
  allowAutoApatti: boolean,
  searchHighlight?: string,
  keyPrefix = 'bi'
): React.ReactNode[] {
  const tokenRegex = /(\*\*[\s\S]+?\*\*|\*[^*]+?\*)/g;
  const tokens = segment.split(tokenRegex);
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
      const inner = tok.slice(2, -2);
      return (
        <strong
          key={`${keyPrefix}-${i}`}
          className="font-semibold text-[#1C1917] dark:text-[#F5F1EA]"
        >
          {renderInlineBoldItalic(
            inner,
            showHighlights,
            allowAutoApatti,
            searchHighlight,
            `${keyPrefix}-b-${i}`
          )}
        </strong>
      );
    }
    if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
      const inner = tok.slice(1, -1);
      return (
        <em key={`${keyPrefix}-${i}`} className="italic">
          {renderHighlightedQuery(inner, searchHighlight)}
        </em>
      );
    }
    return (
      <React.Fragment key={`${keyPrefix}-${i}`}>
        {allowAutoApatti
          ? renderApattiAutoWords(tok, showHighlights, searchHighlight, `${keyPrefix}-ap-${i}`)
          : renderHighlightedQuery(tok, searchHighlight)}
      </React.Fragment>
    );
  });
}

const HIGHLIGHT_CLASS_MAP: Record<string, string> = {
  ruling: 'hl-ruling',
  exception: 'hl-exception',
  def: 'hl-definition',
  special: 'hl-special',
  disputed: 'hl-special',
  parajika: 'hl-parajika',
  sanghadisesa: 'hl-sanghadisesa',
  thullaccaya: 'hl-thullaccaya',
  pacittiya: 'hl-pacittiya',
  dukkata: 'hl-dukkata',
  anapatti: 'hl-anapatti',
};

function renderRichLine(
  line: string,
  showHighlights: boolean,
  searchHighlight: string | undefined,
  prefix: string
): React.ReactNode {
  const hlRegex =
    /(==(?:ruling|exception|def|special|disputed|parajika|sanghadisesa|thullaccaya|pacittiya|dukkata|anapatti):[\s\S]*?==)/g;
  const segments = line.split(hlRegex);

  return segments.map((seg, sIdx) => {
    const match = seg.match(
      /^==(ruling|exception|def|special|disputed|parajika|sanghadisesa|thullaccaya|pacittiya|dukkata|anapatti):([\s\S]*?)==$/
    );
    if (match) {
      const [, kind, content] = match;
      if (!showHighlights) {
        return (
          <React.Fragment key={`${prefix}-seg-${sIdx}`}>
            {renderInlineBoldItalic(
              content,
              false,
              false,
              searchHighlight,
              `${prefix}-s-${sIdx}`
            )}
          </React.Fragment>
        );
      }
      return (
        <mark
          key={`${prefix}-seg-${sIdx}`}
          className={HIGHLIGHT_CLASS_MAP[kind] || 'hl-special'}
        >
          {renderInlineBoldItalic(
            content,
            showHighlights,
            false,
            searchHighlight,
            `${prefix}-s-${sIdx}`
          )}
        </mark>
      );
    }
    return (
      <React.Fragment key={`${prefix}-seg-${sIdx}`}>
        {renderInlineBoldItalic(
          seg,
          showHighlights,
          true,
          searchHighlight,
          `${prefix}-s-${sIdx}`
        )}
      </React.Fragment>
    );
  });
}

export const FormattedText: React.FC<FormattedTextProps> = ({
  text,
  showHighlights = true,
  searchHighlight,
  className = '',
  inlineOnly = false,
}) => {
  if (inlineOnly) {
    return (
      <span className={className}>
        {renderRichLine(text, showHighlights, searchHighlight, 'in')}
      </span>
    );
  }

  const blocks = text.split('\n\n');

  const renderLine = (rawLine: string, keyPrefix: string, idx: number) => {
    const leadingSpaces = rawLine.length - rawLine.trimStart().length;
    const trimmed = rawLine.trim();
    const indentClass =
      leadingSpaces >= 4 ? 'pl-8 sm:pl-10' : leadingSpaces >= 2 ? 'pl-4 sm:pl-6' : 'pl-0';

    // Numbered Pāḷi term + Sinhala meaning:
    // e.g. "1. **සඞ්ඝසුට්ඨුතාය:** සංඝයාගේ යහපත් පැවැත්ම පිණිස"
    // Mobile (<sm): bold Pāḷi term on top, Sinhala meaning cleanly below it.
    // Desktop/Tablet (sm+): bold Pāḷi term on left, Sinhala meaning aligned right beside it.
    const numDefMatch = trimmed.match(
      /^(\d+(?:[–-]\d+)?)\.\s+\*\*([^*]+?)\*\*\s*(?:[:—–-]\s*|\s+)([\s\S]+)$/
    );
    if (numDefMatch) {
      const [, num, rawTerm, meaning] = numDefMatch;
      const cleanTerm = rawTerm.replace(/[:：]\s*$/, '').trim();
      const isCompactTerm = cleanTerm.length <= 36;

      return (
        <div
          key={idx}
          className={`flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 ${indentClass} py-0.5`}
        >
          <div
            className={`flex items-baseline gap-2 shrink-0 ${
              isCompactTerm ? 'sm:w-64 md:w-[19rem]' : ''
            }`}
          >
            <span className="font-mono text-xs font-semibold tabular-nums text-[#8C2D19] dark:text-[#D97757] select-none min-w-[1.5rem] shrink-0">
              {num}.
            </span>
            <strong className="font-semibold text-[#1C1917] dark:text-[#F5F1EA]">
              {renderHighlightedQuery(cleanTerm, searchHighlight)}
            </strong>
          </div>
          <div className="pl-7 sm:pl-0 flex-1 text-[#292524] dark:text-[#E2DDD3]">
            {renderRichLine(meaning, showHighlights, searchHighlight, `${keyPrefix}-nd-${idx}`)}
          </div>
        </div>
      );
    }

    // Bullet item (- or nested -)
    if (trimmed.startsWith('- ')) {
      const isSub = leadingSpaces >= 2;
      return (
        <div
          key={idx}
          className={`flex items-start gap-2.5 ${indentClass} ${!isSub ? 'pt-0.5' : ''}`}
        >
          <span
            className={`select-none shrink-0 ${
              isSub
                ? 'text-stone-400 dark:text-stone-500 mt-[1px]'
                : 'text-[#8C2D19] dark:text-[#D97757] font-bold'
            }`}
          >
            {isSub ? '◦' : '•'}
          </span>
          <div className="flex-1">
            {renderRichLine(
              trimmed.slice(2),
              showHighlights,
              searchHighlight,
              `${keyPrefix}-m-${idx}`
            )}
          </div>
        </div>
      );
    }

    // Plain numbered line (e.g. "1. නිදානය...")
    const numPlainMatch = trimmed.match(/^(\d+(?:[–-]\d+)?)\.\s+([\s\S]+)$/);
    if (numPlainMatch) {
      const [, num, rest] = numPlainMatch;
      return (
        <div key={idx} className={`flex items-baseline gap-2 ${indentClass} py-0.5`}>
          <span className="font-mono text-xs font-semibold tabular-nums text-[#8C2D19] dark:text-[#D97757] select-none min-w-[1.5rem] shrink-0">
            {num}.
          </span>
          <div className="flex-1">
            {renderRichLine(rest, showHighlights, searchHighlight, `${keyPrefix}-np-${idx}`)}
          </div>
        </div>
      );
    }

    return (
      <p key={idx}>
        {renderRichLine(trimmed, showHighlights, searchHighlight, `${keyPrefix}-p-${idx}`)}
      </p>
    );
  };

  return (
    <div className={className}>
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0);
        return (
          <div key={bIdx} className={bIdx > 0 ? 'mt-3.5 space-y-2.5' : 'space-y-2.5'}>
            {lines.map((rawLine, lIdx) => renderLine(rawLine, `b-${bIdx}`, lIdx))}
          </div>
        );
      })}
    </div>
  );
};
