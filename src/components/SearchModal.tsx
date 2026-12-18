import React from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import type { SearchResult, VinayaSection } from '../types/vinaya';
import { extractSnippet, normalizeTextForSearch, stripMarkup } from '../utils/formatText';

type SearchScope = 'all' | 'vinaya_pali' | 'kankhavitarani' | 'samantapasadika';

interface SearchModalProps {
  isOpen: boolean;
  sections: VinayaSection[];
  initialQuery?: string;
  onClose: () => void;
  onNavigateResult: (sectionId: string, paragraphId: string, query: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  sections,
  initialQuery = '',
  onClose,
  onNavigateResult,
}) => {
  const [query, setQuery] = React.useState(initialQuery);
  const [scope, setScope] = React.useState<SearchScope>('all');
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const totalParagraphs = React.useMemo(
    () => sections.reduce((acc, s) => acc + s.paragraphs.length, 0),
    [sections]
  );

  const results = React.useMemo<SearchResult[]>(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    const normQ = normalizeTextForSearch(q);

    const out: SearchResult[] = [];

    for (const section of sections) {
      for (const p of section.paragraphs) {
        const matchedIn: string[] = [];
        let bestText = '';
        let score = 0;

        const cleanTrans = stripMarkup(p.translation);
        const normTrans = normalizeTextForSearch(cleanTrans);
        const normTopic = normalizeTextForSearch(p.subtopic || '');
        const tableText = (p.tables || [])
          .map((t) => `${t.caption} ${t.headers.join(' ')} ${t.rows.flat().join(' ')}`)
          .join(' ');
        const normTable = normalizeTextForSearch(tableText);
        const normPali = normalizeTextForSearch(p.paliSinhala || '');

        const matchesCanon =
          p.sourceType === 'vinaya_pali' || p.sourceType === 'patimokkha_mula';
        const matchesKankha = p.sourceType === 'kankhavitarani';

        if (
          scope === 'all' ||
          (scope === 'vinaya_pali' && matchesCanon) ||
          (scope === 'kankhavitarani' && matchesKankha)
        ) {
          if (normPali && normPali.includes(normQ)) {
            matchedIn.push(matchesKankha ? 'කඞ්ඛාවිතරණී (පාළි)' : 'පෙළ (පාළි)');
            bestText = p.paliSinhala || '';
            score += 4;
          }
          if (normTopic.includes(normQ)) {
            matchedIn.push('මාතෘකාව');
            if (!bestText) bestText = p.subtopic || cleanTrans;
            score += 5;
          }
          if (normTrans.includes(normQ)) {
            matchedIn.push(matchesKankha ? 'කඞ්ඛාවිතරණී' : 'පෙළ');
            if (!bestText) bestText = cleanTrans;
            score += 3;
          }
          if (normTable.includes(normQ)) {
            matchedIn.push('වගුව');
            if (!bestText) bestText = tableText;
            score += 2;
          }
        }

        if (scope === 'all' || scope === 'vinaya_pali') {
          const canonFull = (p.canonExtraNotes || [])
            .map((n) => `${n.source} ${stripMarkup(n.detail)}`)
            .join(' ');
          const wordsFull = (p.wordAnalysis || [])
            .map((w) => `${w.term} ${w.grammar} ${w.meaning}`)
            .join(' ');
          if (canonFull && normalizeTextForSearch(canonFull).includes(normQ)) {
            matchedIn.push('පෙළ විශේෂ');
            if (!bestText) bestText = canonFull;
            score += 3;
          }
          if (wordsFull && normalizeTextForSearch(wordsFull).includes(normQ)) {
            matchedIn.push('පද විග්‍රහය');
            if (!bestText) bestText = wordsFull;
            score += 3;
          }
        }

        if (scope === 'all' || scope === 'samantapasadika') {
          const samantaFull = (p.samantapasadikaNotes || [])
            .map((n) => `${n.source} ${stripMarkup(n.detail)}`)
            .join(' ');
          if (samantaFull && normalizeTextForSearch(samantaFull).includes(normQ)) {
            matchedIn.push('Sp.');
            if (!bestText) bestText = samantaFull;
            score += 4;
          }
        }

        if (matchedIn.length > 0) {
          out.push({
            paragraph: p,
            section,
            matchedIn,
            snippet: extractSnippet(bestText, q, 85),
            score,
          });
        }
      }
    }

    return out.sort((a, b) => b.score - a.score).slice(0, 60);
  }, [query, scope, sections]);

  if (!isOpen) return null;

  const scopeItems: { id: SearchScope; label: string }[] = [
    { id: 'all', label: 'සියල්ල' },
    { id: 'vinaya_pali', label: 'පෙළ' },
    { id: 'kankhavitarani', label: 'කඞ්ඛාවිතරණී' },
    { id: 'samantapasadika', label: 'Sp. සමන්තපාසාදිකා' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-8 sm:pt-16 px-3 sm:px-6">
      <div
        className="fixed inset-0 bg-stone-950/60 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="විනය පෙළ හා අටුවා සෙවුම"
        className="relative w-full max-w-3xl bg-[#FBF9F5] dark:bg-[#171411] border border-stone-300 dark:border-stone-700 shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-stone-200 dark:border-stone-800">
          <Search className="w-4 h-4 text-stone-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="පෙළ, කඞ්ඛාවිතරණී හෝ Sp. තුළ සොයන්න..."
            className="flex-1 bg-transparent text-sm sm:text-base text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
            >
              මකන්න
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="සෙවුම වසන්න"
            className="p-1 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto px-4 py-2 border-b border-stone-200 dark:border-stone-800 bg-[#F4EFE6]/60 dark:bg-[#13110E]">
          {scopeItems.map((item) => {
            const isActive = scope === item.id;
            const isSp = item.id === 'samantapasadika';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScope(item.id)}
                className={`px-2.5 py-1 text-xs whitespace-nowrap shrink-0 border transition-colors ${
                  isActive
                    ? isSp
                      ? 'border-purple-700 text-purple-900 bg-purple-100/80 dark:border-purple-400 dark:text-purple-200 dark:bg-purple-900/35 font-medium'
                      : 'border-[#8C2D19] text-[#8C2D19] bg-[#8C2D19]/10 dark:border-[#D97757] dark:text-[#F5C7B8] dark:bg-[#D97757]/15 font-medium'
                    : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-stone-200/80 dark:divide-stone-800/80">
          {query.trim().length < 2 ? (
            <div className="p-6 sm:p-8 text-center space-y-3">
              <p className="text-sm text-stone-600 dark:text-stone-400">
                සමස්ත කොටස් {totalParagraphs} පුරා සෙවීමට අවම වශයෙන් අකුරු 2 ක් ඇතුළත් කරන්න.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                {['සුදින්න', 'ධනිය', 'මිගලණ්ඩික', 'වග්ගුමුදා', 'සමන්තපාසාදිකා', 'සීමා', 'පඤ්චමාසක', 'අධිමාන'].map(
                  (sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => setQuery(sample)}
                      className="px-2.5 py-1 border border-stone-300 dark:border-stone-700 text-xs text-stone-700 dark:text-stone-300 hover:border-[#8C2D19] dark:hover:border-[#D97757]"
                    >
                      {sample}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-sm text-stone-500 dark:text-stone-400">
              තෝරාගත් කොටස තුළ “{query}” සඳහා ගැලපෙන ඡේද කිසිවක් හමු නොවීය.
            </div>
          ) : (
            results.map((res) => (
              <button
                key={`${res.section.id}-${res.paragraph.id}`}
                type="button"
                onClick={() => {
                  onNavigateResult(res.section.id, res.paragraph.id, query.trim());
                  onClose();
                }}
                className="w-full text-left px-4 sm:px-5 py-3.5 hover:bg-[#F3EFE6]/80 dark:hover:bg-[#1E1A15] transition-colors flex items-start justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono font-semibold text-[#8C2D19] dark:text-[#E58D6E]">
                      {res.paragraph.numberLabel}
                    </span>
                    <span className="text-stone-400">·</span>
                    <span className="text-stone-600 dark:text-stone-400">
                      {res.section.shortLabel}
                    </span>
                    <span className="text-stone-400">·</span>
                    <span className={res.matchedIn.includes('Sp.') ? 'text-purple-800 dark:text-purple-300 font-medium' : 'text-stone-700 dark:text-stone-300'}>
                      {res.matchedIn.join(', ')}
                    </span>
                  </div>
                  {res.paragraph.subtopic && (
                    <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                      {res.paragraph.subtopic}
                    </div>
                  )}
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-2">
                    {res.snippet}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 shrink-0 mt-1" />
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-stone-200 dark:border-stone-800 bg-[#F4EFE6]/60 dark:bg-[#13110E] flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400">
          <span>පෙළ · කඞ්ඛාවිතරණී · <span className="text-purple-800 dark:text-purple-300 font-medium">Sp. සමන්තපාසාදිකා</span></span>
          <span>{results.length > 0 ? `ගැලපීම් ${results.length} කි` : 'වැසීමට ESC ඔබන්න'}</span>
        </div>
      </div>
    </div>
  );
};
