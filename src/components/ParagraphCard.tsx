import React from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  ScrollText,
} from 'lucide-react';
import type { DisplayMode, VinayaParagraph } from '../types/vinaya';
import { FormattedText } from './FormattedText';

interface ParagraphCardProps {
  paragraph: VinayaParagraph;
  displayMode: DisplayMode;
  showHighlights: boolean;
  isFocusedTarget: boolean;
  searchHighlight?: string;
}

export const ParagraphCard: React.FC<ParagraphCardProps> = ({
  paragraph,
  displayMode,
  showHighlights,
  isFocusedTarget,
  searchHighlight,
}) => {
  // Only Kkh. Pāḷi is collapsible (defaults to collapsed);
  // Vin. rule establishments are shown directly without collapsing.
  const isPaliCollapsible = paragraph.sourceType === 'kankhavitarani';

  const [isPaliOpen, setIsPaliOpen] = React.useState<boolean>(!isPaliCollapsible);
  const [isSamantaOpen, setIsSamantaOpen] = React.useState<boolean>(true);
  const [isCanonExtraOpen, setIsCanonExtraOpen] = React.useState<boolean>(true);
  const [copied, setCopied] = React.useState(false);

  const handleCopyPali = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!paragraph.paliSinhala) return;
    try {
      await navigator.clipboard.writeText(paragraph.paliSinhala);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure silently
    }
  };

  const isVerse = paragraph.kind === 'verse';
  const hasPaliText = Boolean(paragraph.paliSinhala && paragraph.paliSinhala.trim().length > 0);
  const hasSamanta = Boolean(
    paragraph.samantapasadikaNotes && paragraph.samantapasadikaNotes.length > 0
  );
  const hasCanonExtra = Boolean(
    paragraph.canonExtraNotes && paragraph.canonExtraNotes.length > 0
  );
  const hasWordAnalysis = Boolean(paragraph.wordAnalysis && paragraph.wordAnalysis.length > 0);

  const defaultPaliLabel = paragraph.paliBoxLabel || 'පාළි පාඨය';

  return (
    <article
      id={`para-${paragraph.id}`}
      className={`scroll-mt-32 border transition-colors ${
        isFocusedTarget
          ? 'border-[#8C2D19] dark:border-[#D97757] bg-[#FBF7F0] dark:bg-[#1E1915]'
          : 'border-stone-200 dark:border-stone-800 bg-white/95 dark:bg-[#171411]'
      }`}
    >
      {/* Clean Card Header */}
      <header className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 px-4 sm:px-6 py-2.5 bg-[#F5F1E9]/85 dark:bg-[#1D1915] border-b border-stone-200/85 dark:border-stone-800/85">
        <span className="font-mono text-xs font-semibold tabular-nums text-stone-600 dark:text-stone-400 shrink-0">
          {paragraph.numberLabel}
        </span>
        {paragraph.subtopic && (
          <>
            <span className="text-stone-300 dark:text-stone-700">·</span>
            <h4 className="font-display text-[0.95rem] sm:text-base font-semibold text-stone-950 dark:text-stone-50">
              {paragraph.subtopic}
            </h4>
          </>
        )}
        {paragraph.paliCitation && (
          <span className="text-[11px] text-stone-500 dark:text-stone-400 hidden lg:inline ml-1">
            ({paragraph.paliCitation})
          </span>
        )}
      </header>

      <div className="px-4 sm:px-6 py-4 space-y-4">
        {/* Pāḷi Text Block */}
        {displayMode === 'pali_sinhala' && hasPaliText && (
          <div className="bg-[#F6F2E9]/75 dark:bg-[#13110E] border border-stone-200/90 dark:border-stone-800/90">
            {isPaliCollapsible ? (
              <button
                type="button"
                onClick={() => setIsPaliOpen((prev) => !prev)}
                aria-expanded={isPaliOpen}
                className="w-full flex items-center justify-between gap-2 px-3.5 py-2 text-left hover:bg-stone-200/35 dark:hover:bg-stone-800/35 transition-colors group"
              >
                <span className="text-xs font-medium text-stone-700 dark:text-stone-300 truncate group-hover:text-stone-950 dark:group-hover:text-stone-100 transition-colors">
                  {defaultPaliLabel}
                </span>
                {isPaliOpen ? (
                  <ChevronDown className="w-4 h-4 text-stone-400 dark:text-stone-500 group-hover:text-[#8C2D19] dark:group-hover:text-[#E58D6E] transition-colors shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-stone-400 dark:text-stone-500 group-hover:text-[#8C2D19] dark:group-hover:text-[#E58D6E] transition-colors shrink-0" />
                )}
              </button>
            ) : (
              <div className="w-full flex items-center justify-between gap-2 px-3.5 py-1.5 bg-[#F4EFE6]/80 dark:bg-[#1C1814]">
                <span className="text-xs font-medium text-[#8C2D19] dark:text-[#E58D6E] truncate">
                  {defaultPaliLabel}
                </span>
                <button
                  type="button"
                  onClick={handleCopyPali}
                  className="inline-flex items-center gap-1 text-[11px] text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors shrink-0"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'පිටපත් විය' : 'පිටපත්'}</span>
                </button>
              </div>
            )}

            {(!isPaliCollapsible || isPaliOpen) && (
              <div className="px-3.5 sm:px-4 pb-3.5 pt-2.5 border-t border-stone-200/70 dark:border-stone-800/70 space-y-2">
                {isPaliCollapsible && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleCopyPali}
                      className="inline-flex items-center gap-1 text-[11px] text-stone-500 hover:text-[#8C2D19] dark:text-stone-400 dark:hover:text-[#E58D6E] transition-colors"
                    >
                      {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copied ? 'පිටපත් විය' : 'පිටපත්'}</span>
                    </button>
                  </div>
                )}
                <div
                  className={`font-sinhala text-[0.97rem] sm:text-[1.03rem] text-stone-800 dark:text-stone-200 ${
                    isVerse ? 'whitespace-pre-line' : ''
                  }`}
                >
                  {paragraph.paliSinhala}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Main Clean Sinhala Body */}
        <div>
          <FormattedText
            text={paragraph.translation}
            showHighlights={showHighlights}
            searchHighlight={searchHighlight}
            className={`font-editorial text-[1rem] sm:text-[1.0625rem] leading-[1.9] text-[#1C1917] dark:text-[#ECE7DD] ${
              isVerse ? 'pl-1' : ''
            }`}
          />
        </div>

        {/* Structured Sinhala Tables */}
        {paragraph.tables && paragraph.tables.length > 0 && (
          <div className="space-y-4 pt-1">
            {paragraph.tables.map((tbl, idx) => (
              <div
                key={idx}
                className="border border-stone-200 dark:border-stone-800 overflow-hidden bg-[#FBF9F5] dark:bg-[#13110E]"
              >
                <div className="px-3.5 py-2 bg-[#F3EFE6] dark:bg-[#1C1915] border-b border-stone-200 dark:border-stone-800 text-xs font-semibold text-stone-800 dark:text-stone-200">
                  {tbl.caption}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-100/60 dark:bg-stone-900/40">
                        {tbl.headers.map((h, hIdx) => (
                          <th
                            key={hIdx}
                            className="px-3.5 py-2 text-xs font-semibold text-stone-700 dark:text-stone-300"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800/70">
                      {tbl.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="hover:bg-stone-100/40 dark:hover:bg-stone-800/20 transition-colors"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                cIdx === 0
                                  ? 'font-medium text-stone-900 dark:text-stone-100 tabular-nums'
                                  : 'text-stone-700 dark:text-stone-300'
                              }`}
                            >
                              <FormattedText
                                text={cell}
                                inlineOnly
                                showHighlights={showHighlights}
                                searchHighlight={searchHighlight}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {tbl.footnote && (
                  <div className="px-3.5 py-2 border-t border-stone-200/70 dark:border-stone-800/70 text-xs text-stone-500 dark:text-stone-400">
                    {tbl.footnote}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Extra Canonical / Word-Analysis Notes */}
        {(hasCanonExtra || hasWordAnalysis) && (
          <div className="border border-stone-300/85 dark:border-stone-700 bg-[#F8F5EE]/90 dark:bg-[#161310]">
            <button
              type="button"
              onClick={() => setIsCanonExtraOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-left hover:bg-stone-200/40 dark:hover:bg-stone-800/35 transition-colors group"
            >
              <div className="flex items-center gap-2 min-w-0">
                <ScrollText className="w-3.5 h-3.5 text-stone-700 dark:text-stone-300 shrink-0" />
                <span className="text-xs font-semibold text-stone-800 dark:text-stone-200 truncate">
                  පෙළ විශේෂ කරුණු හා පද විග්‍රහය
                </span>
              </div>
              {isCanonExtraOpen ? (
                <ChevronDown className="w-4 h-4 text-stone-400 dark:text-stone-500 group-hover:text-[#8C2D19] dark:group-hover:text-[#E58D6E] transition-colors shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-stone-400 dark:text-stone-500 group-hover:text-[#8C2D19] dark:group-hover:text-[#E58D6E] transition-colors shrink-0" />
              )}
            </button>

            {isCanonExtraOpen && (
              <div className="px-4 pb-4 pt-2.5 border-t border-stone-200/80 dark:border-stone-800 space-y-3">
                {paragraph.wordAnalysis && paragraph.wordAnalysis.length > 0 && (
                  <div className="overflow-x-auto border border-stone-200 dark:border-stone-800 bg-white/85 dark:bg-[#12100E]">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-900/50">
                          <th className="px-3 py-2 font-semibold text-stone-700 dark:text-stone-300">
                            පාළි පදය
                          </th>
                          <th className="px-3 py-2 font-semibold text-stone-700 dark:text-stone-300">
                            ව්‍යාකරණය
                          </th>
                          <th className="px-3 py-2 font-semibold text-stone-700 dark:text-stone-300">
                            විනය අර්ථය
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800/70">
                        {paragraph.wordAnalysis.map((w, wIdx) => (
                          <tr key={wIdx}>
                            <td className="px-3 py-2 align-top font-medium text-stone-900 dark:text-stone-100">
                              {w.term}
                            </td>
                            <td className="px-3 py-2 align-top text-stone-600 dark:text-stone-400">
                              {w.grammar}
                            </td>
                            <td className="px-3 py-2 align-top text-stone-700 dark:text-stone-300 leading-relaxed">
                              {w.meaning}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {paragraph.canonExtraNotes &&
                  paragraph.canonExtraNotes.map((cn, idx) => (
                    <div
                      key={idx}
                      className="text-sm leading-relaxed text-stone-800 dark:text-stone-200 space-y-1"
                    >
                      <div className="font-semibold text-stone-900 dark:text-stone-100">
                        {cn.source}
                      </div>
                      <FormattedText
                        text={cn.detail}
                        showHighlights={showHighlights}
                        searchHighlight={searchHighlight}
                      />
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* Samantapāsādikā Aṭṭhakathā Notes Right at the Relevant Spot (Color Code: Purple for Sp.) */}
        {hasSamanta && paragraph.samantapasadikaNotes && (
          <div className="border border-purple-300/80 dark:border-purple-500/40 bg-purple-50/75 dark:bg-[#1E132B]/85">
            <button
              type="button"
              onClick={() => setIsSamantaOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-left hover:bg-purple-950/5 dark:hover:bg-purple-400/5 transition-colors group"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 bg-purple-700 dark:bg-purple-400 shrink-0" />
                <BookOpen className="w-3.5 h-3.5 text-purple-800 dark:text-purple-300 shrink-0" />
                <span className="text-xs font-semibold text-purple-900 dark:text-purple-300 truncate">
                  <span className="font-mono font-bold mr-1">Sp.</span> · සමන්තපාසාදිකා අට්ඨකථාව
                </span>
              </div>
              {isSamantaOpen ? (
                <ChevronDown className="w-4 h-4 text-purple-500 dark:text-purple-400 group-hover:text-purple-900 dark:group-hover:text-purple-200 transition-colors shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-purple-500 dark:text-purple-400 group-hover:text-purple-900 dark:group-hover:text-purple-200 transition-colors shrink-0" />
              )}
            </button>

            {isSamantaOpen && (
              <div className="px-4 pb-4 pt-2.5 border-t border-purple-200/80 dark:border-purple-500/20 space-y-3">
                {paragraph.samantapasadikaNotes.map((note, nIdx) => (
                  <div
                    key={nIdx}
                    className="text-sm leading-relaxed text-stone-800 dark:text-stone-200 space-y-2"
                  >
                    <div className="font-semibold text-purple-900 dark:text-purple-300">
                      {note.source}
                    </div>
                    <FormattedText
                      text={note.detail}
                      showHighlights={showHighlights}
                      searchHighlight={searchHighlight}
                    />
                    {note.table && (
                      <div className="border border-purple-200 dark:border-purple-500/30 overflow-hidden bg-white/80 dark:bg-[#160E20]/80 mt-2">
                        <div className="px-3 py-1.5 bg-purple-100/70 dark:bg-purple-950/50 border-b border-purple-200 dark:border-purple-500/30 text-xs font-semibold text-purple-950 dark:text-purple-200">
                          {note.table.caption}
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="border-b border-purple-200/80 dark:border-purple-500/25 bg-purple-50/70 dark:bg-purple-950/30">
                                {note.table.headers.map((h, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className="px-3 py-1.5 text-xs font-semibold text-purple-900 dark:text-purple-200"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-purple-200/60 dark:divide-purple-500/20">
                              {note.table.rows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-3 py-2 align-top leading-relaxed ${
                                        cIdx === 0
                                          ? 'font-medium text-stone-900 dark:text-stone-100 tabular-nums'
                                          : 'text-stone-700 dark:text-stone-300'
                                      }`}
                                    >
                                      <FormattedText
                                        text={cell}
                                        inlineOnly
                                        showHighlights={showHighlights}
                                        searchHighlight={searchHighlight}
                                      />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {note.table.footnote && (
                          <div className="px-3 py-1.5 border-t border-purple-200/70 dark:border-purple-500/20 text-xs text-purple-900/75 dark:text-purple-300/75">
                            {note.table.footnote}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
