import React from 'react';
import { Bookmark, Trash2, X, ArrowUpRight, Copy, Check } from 'lucide-react';
import type { BookmarkEntry, VinayaSection } from '../types/vinaya';
import { stripMarkup } from '../utils/formatText';

interface BookmarksDrawerProps {
  isOpen: boolean;
  bookmarks: BookmarkEntry[];
  notes: Record<string, string>;
  highlightedIds: string[];
  sections: VinayaSection[];
  onClose: () => void;
  onJump: (sectionId: string, paragraphId: string) => void;
  onRemoveBookmark: (paragraphId: string) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  bookmarks,
  notes,
  highlightedIds,
  sections,
  onClose,
  onJump,
  onRemoveBookmark,
}) => {
  const [copiedExport, setCopiedExport] = React.useState(false);

  if (!isOpen) return null;

  const findParagraph = (sectionId: string, paragraphId: string) => {
    const sec = sections.find((s) => s.id === sectionId);
    const para = sec?.paragraphs.find((p) => p.id === paragraphId);
    return { sec, para };
  };

  const handleExportMarkdown = async () => {
    const lines: string[] = ['# කඞ්ඛාවිතරණී හා විනය පෙළ අධ්‍යයන පිටු සලකුණු\n'];
    bookmarks.forEach((b) => {
      const { sec, para } = findParagraph(b.sectionId, b.paragraphId);
      lines.push(`## ${b.numberLabel} (${sec?.shortLabel || b.sectionId})`);
      if (para?.subtopic) lines.push(`**මාතෘකාව:** ${para.subtopic}`);
      if (para?.paliSinhala) lines.push(`> ${para.paliSinhala}`);
      else if (para?.translation) lines.push(stripMarkup(para.translation).slice(0, 220) + '…');
      if (notes[b.paragraphId]) lines.push(`**සටහන:** ${notes[b.paragraphId]}`);
      lines.push('');
    });
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedExport(true);
      setTimeout(() => setCopiedExport(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-stone-950/50 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="සුරැකි පිටු සලකුණු හා සටහන්"
        className="relative w-full max-w-md bg-[#FBF9F5] dark:bg-[#171411] border-l border-stone-200 dark:border-stone-800 shadow-2xl z-10 flex flex-col h-full"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#8C2D19] dark:text-[#D97757]" />
            <h2 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100">
              පිටු සලකුණු හා සටහන්
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="පිටු සලකුණු කවුළුව වසන්න"
            className="p-1.5 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-2.5 border-b border-stone-200 dark:border-stone-800 bg-[#F4EFE6]/70 dark:bg-[#13110E] flex items-center justify-between text-xs text-stone-600 dark:text-stone-400">
          <span className="tabular-nums">
            සලකුණු {bookmarks.length} · සටහන් {Object.keys(notes).length} · වර්ණ {highlightedIds.length}
          </span>
          {bookmarks.length > 0 && (
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-1 text-[#8C2D19] dark:text-[#E58D6E] hover:underline"
            >
              {copiedExport ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copiedExport ? 'පිටපත් විය' : 'සටහන් පිටපත් කරන්න'}</span>
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-stone-200/80 dark:divide-stone-800/80">
          {bookmarks.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm text-stone-600 dark:text-stone-400">
                තවමත් පිටු සලකුණු කිසිවක් සුරැකී නැත.
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-500 leading-relaxed">
                වැදගත් විනය නීති, කථාවස්තු හෝ සමන්තපාසාදිකා විවරණ පහසුවෙන් නැවත කියවීම සඳහා ඕනෑම ඡේදයක පිටු සලකුණු අයිකනය ඔබන්න.
              </p>
            </div>
          ) : (
            bookmarks.map((bm) => {
              const { sec, para } = findParagraph(bm.sectionId, bm.paragraphId);
              const note = notes[bm.paragraphId];
              const previewText = para
                ? para.paliSinhala || stripMarkup(para.translation)
                : '';

              return (
                <div key={bm.paragraphId} className="p-4 hover:bg-[#F4EFE6]/50 dark:hover:bg-[#1C1814]/50 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onJump(bm.sectionId, bm.paragraphId);
                        onClose();
                      }}
                      className="text-left flex-1 min-w-0 group"
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-[#8C2D19] dark:text-[#E58D6E]">
                          {bm.numberLabel}
                        </span>
                        <span className="text-stone-400">·</span>
                        <span className="text-stone-600 dark:text-stone-400 truncate">
                          {sec?.shortLabel || bm.subtitle}
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-stone-400 group-hover:text-[#8C2D19] dark:group-hover:text-[#D97757] shrink-0" />
                      </div>
                      <div className="text-sm font-medium text-stone-900 dark:text-stone-100 mt-0.5">
                        {para?.subtopic || bm.subtitle}
                      </div>
                      {previewText && (
                        <p className="font-sinhala text-xs text-stone-600 dark:text-stone-400 line-clamp-2 mt-1">
                          {previewText}
                        </p>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveBookmark(bm.paragraphId)}
                      aria-label={`${bm.numberLabel} පිටු සලකුණ ඉවත් කරන්න`}
                      className="p-1.5 text-stone-400 hover:text-red-700 dark:hover:text-red-400 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {note && (
                    <div className="mt-2 px-2.5 py-1.5 bg-[#EEF2F7]/80 dark:bg-[#171E29]/70 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300">
                      <span className="font-medium text-[#1E3A8A] dark:text-blue-300 mr-1.5">
                        සටහන:
                      </span>
                      {note}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};
