import React from 'react';
import { Check, ChevronDown, ChevronRight, Copy, ListChecks } from 'lucide-react';
import type { DisplayMode, SaptadasakaraItem } from '../types/vinaya';
import { FormattedText } from './FormattedText';

interface SaptadasakaraTableProps {
  title: string;
  items: SaptadasakaraItem[];
  paliText?: string;
  displayMode: DisplayMode;
  showHighlights: boolean;
}

export const SaptadasakaraTable: React.FC<SaptadasakaraTableProps> = ({
  title,
  items,
  paliText,
  displayMode,
  showHighlights,
}) => {
  const [isPaliOpen, setIsPaliOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!paliText) return;
    try {
      await navigator.clipboard.writeText(paliText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures silently
    }
  };

  return (
    <section aria-label="සප්තදසාකාරය" className="space-y-4">
      <div className="border border-stone-300 dark:border-stone-700 bg-white/95 dark:bg-[#161310] overflow-hidden">
        {/* Table Header Bar */}
        <div className="px-4 sm:px-6 py-3 bg-[#F6EFE6] dark:bg-[#1E1915] border-b border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <ListChecks className="w-4 h-4 text-[#8C2D19] dark:text-[#D97757] shrink-0" />
            <h2 className="font-display text-base sm:text-lg font-semibold text-stone-950 dark:text-stone-50">
              සප්තදසාකාරය (ලක්ෂණ 17) — {title}
            </h2>
          </div>
          <span className="text-[11px] text-stone-500 dark:text-stone-400">
            කඞ්ඛාවිතරණී මාතිකා යෝජනාව
          </span>
        </div>

        {/* Collapsible Original Kkh. Pāḷi Passage (when Pāḷi + Sinhala is active) */}
        {displayMode === 'pali_sinhala' && paliText && (
          <div className="border-b border-stone-200 dark:border-stone-800 bg-[#F6F2E9]/70 dark:bg-[#13110E]">
            <button
              type="button"
              onClick={() => setIsPaliOpen((prev) => !prev)}
              aria-expanded={isPaliOpen}
              className="w-full flex items-center justify-between gap-2 px-4 sm:px-6 py-2.5 text-left hover:bg-stone-200/35 dark:hover:bg-stone-800/35 transition-colors group"
            >
              <span className="text-xs font-medium text-stone-700 dark:text-stone-300 truncate group-hover:text-stone-950 dark:group-hover:text-stone-100 transition-colors">
                සත්තරසධා මාතිකා යෝජනා · පාළි පාඨය
              </span>
              {isPaliOpen ? (
                <ChevronDown className="w-4 h-4 text-stone-400 dark:text-stone-500 group-hover:text-[#8C2D19] dark:group-hover:text-[#E58D6E] transition-colors shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-stone-400 dark:text-stone-500 group-hover:text-[#8C2D19] dark:group-hover:text-[#E58D6E] transition-colors shrink-0" />
              )}
            </button>

            {isPaliOpen && (
              <div className="px-4 sm:px-6 pb-4 pt-2.5 border-t border-stone-200/70 dark:border-stone-800/70 space-y-2">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-[11px] text-stone-500 hover:text-[#8C2D19] dark:text-stone-400 dark:hover:text-[#E58D6E] transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copied ? 'පිටපත් විය' : 'පිටපත්'}</span>
                  </button>
                </div>
                <div className="font-sinhala text-[0.97rem] sm:text-[1.03rem] text-stone-800 dark:text-stone-200 whitespace-pre-line">
                  {paliText}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Crisp 2-Column Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#8C2D19] dark:bg-[#2B1712] text-white dark:text-[#F5C7B8] border-b border-[#732312] dark:border-stone-700">
                <th className="w-44 sm:w-60 px-4 sm:px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide">
                  ආකාරය
                </th>
                <th className="px-4 sm:px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide">
                  මෙම ශික්ෂාපදයෙහි
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
              {items.map((item) => {
                const isVipatti = item.emphasis === 'vipatti';
                const isAnga = item.emphasis === 'anga';

                return (
                  <tr
                    key={item.index}
                    className={
                      isVipatti
                        ? 'bg-[#FBF4EA]/85 dark:bg-[#211A14]/90'
                        : isAnga
                        ? 'bg-[#F6EFE8]/65 dark:bg-[#1B1612]/70'
                        : 'hover:bg-[#FAF7F2] dark:hover:bg-[#1A1714] transition-colors'
                    }
                  >
                    <td className="px-4 sm:px-6 py-3.5 align-top">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] tabular-nums text-stone-400 dark:text-stone-500 shrink-0">
                          {String(item.index).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-sm sm:text-[0.95rem] font-semibold leading-snug ${
                              isVipatti || isAnga
                                ? 'text-[#8C2D19] dark:text-[#E58D6E]'
                                : 'text-stone-900 dark:text-stone-100'
                            }`}
                          >
                            {item.akara}
                          </div>
                          {item.paliTerm && (
                            <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                              {item.paliTerm}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 align-top text-sm sm:text-[0.95rem] leading-relaxed text-stone-800 dark:text-stone-200">
                      <FormattedText
                        text={item.detail}
                        showHighlights={showHighlights}
                        className="space-y-1.5"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Closing Kaṅkhāvitaraṇī Note */}
        <div className="px-4 sm:px-6 py-3 border-t border-stone-200 dark:border-stone-800 bg-[#FAF7F2] dark:bg-[#141210] text-xs sm:text-[0.82rem] text-stone-600 dark:text-stone-400 leading-relaxed">
          මෙම සමුට්ඨාන ආදිය හිමි වන්නේ <strong>ඇවැතට (ආපත්තියා)</strong> මිස <strong>ශික්ෂාපදයට</strong> නොවේ; ව්‍යවහාර පහසුව සඳහා සියලු අටුවාවන්හි ශික්ෂාපද ශීර්ෂයෙන් දේශනා කොට ඇති බැවින් අක්ෂරයට වඩා අදහස ගත යුතු ය.
        </div>
      </div>
    </section>
  );
};
