import React from 'react';
import { RotateCcw, X } from 'lucide-react';

export type ReaderThemeId = 'parchment' | 'cream' | 'mint' | 'sky' | 'night';

interface ThemeOption {
  id: ReaderThemeId;
  label: string;
  swatch: string;
}

export const READER_THEMES: ThemeOption[] = [
  { id: 'parchment', label: 'පුස්කොළ', swatch: '#F5EFE2' },
  { id: 'cream', label: 'ක්‍රීම්', swatch: '#ECDAB5' },
  { id: 'mint', label: 'මින්ට්', swatch: '#CDE8DA' },
  { id: 'sky', label: 'ලා නිල්', swatch: '#CFE4F7' },
  { id: 'night', label: 'අඳුරු', swatch: '#12100E' },
];

interface SettingsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ReaderThemeId;
  onChangeTheme: (theme: ReaderThemeId) => void;
  fontSizePx: number;
  onChangeFontSize: (nextPx: number) => void;
}

export const SettingsSheet: React.FC<SettingsSheetProps> = ({
  isOpen,
  onClose,
  theme,
  onChangeTheme,
  fontSizePx,
  onChangeFontSize,
}) => {
  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeThemeObj =
    READER_THEMES.find((t) => t.id === theme) || READER_THEMES[0];
  const scalePercent = Math.round((fontSizePx / 16) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end no-print"
      role="dialog"
      aria-modal="true"
      aria-label="සැකසුම්"
    >
      {/* Backdrop Scrim */}
      <div
        className="fixed inset-0 bg-stone-950/45 backdrop-blur-[1px]"
        onClick={onClose}
      />

      {/* Slide-over Sheet */}
      <aside className="relative z-10 w-full max-w-sm h-full bg-[#FBF9F5] dark:bg-[#171411] border-l border-stone-300 dark:border-stone-800 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="h-14 px-5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between shrink-0">
          <h2 className="font-display text-lg font-semibold text-stone-950 dark:text-stone-50">
            සැකසුම්
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="සැකසුම් වසන්න"
            className="p-1.5 text-stone-500 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-50 border border-transparent hover:border-stone-300 dark:hover:border-stone-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Theme Swatches */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-700 dark:text-stone-300">
                තේමාව
              </span>
              <span className="text-stone-500 dark:text-stone-400">
                {activeThemeObj.label}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2.5">
              {READER_THEMES.map((opt) => {
                const isSelected = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeTheme(opt.id)}
                    aria-label={opt.label}
                    aria-pressed={isSelected}
                    title={opt.label}
                    className="flex flex-col items-center gap-1.5 group cursor-pointer"
                  >
                    <span
                      className={`w-10 h-10 rounded-full block border transition-all ${
                        isSelected
                          ? 'ring-2 ring-offset-2 ring-[#8C2D19] dark:ring-[#D97757] dark:ring-offset-[#171411] border-stone-400'
                          : 'border-stone-300 dark:border-stone-700 group-hover:scale-105'
                      }`}
                      style={{
                        background:
                          opt.id === 'night'
                            ? 'linear-gradient(135deg, #12100E 55%, #D97757 55%)'
                            : opt.swatch,
                      }}
                    />
                    <span
                      className={`text-[11px] leading-tight ${
                        isSelected
                          ? 'font-semibold text-[#8C2D19] dark:text-[#F5C7B8]'
                          : 'text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Font Size Stepper */}
          <section className="space-y-2.5 pt-4 border-t border-stone-200 dark:border-stone-800">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-700 dark:text-stone-300">
                අකුරු ප්‍රමාණය
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono tabular-nums text-stone-500 dark:text-stone-400">
                  {scalePercent}%
                </span>
                {fontSizePx !== 16 && (
                  <button
                    type="button"
                    onClick={() => onChangeFontSize(16)}
                    title="ප්‍රකෘති ප්‍රමාණයට (100%)"
                    className="inline-flex items-center gap-1 text-[11px] text-[#8C2D19] dark:text-[#E58D6E] hover:underline"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>100%</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={fontSizePx <= 13}
                onClick={() => onChangeFontSize(Math.max(13, fontSizePx - 1))}
                aria-label="අකුරු කුඩා කරන්න"
                className="w-11 h-10 border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1915] hover:border-[#8C2D19] dark:hover:border-[#D97757] text-sm font-semibold text-stone-800 dark:text-stone-200 disabled:opacity-35 disabled:cursor-default transition-colors"
              >
                A<sup>−</sup>
              </button>

              <input
                type="range"
                min={13}
                max={22}
                step={1}
                value={fontSizePx}
                onChange={(e) => onChangeFontSize(Number(e.target.value))}
                aria-label="අකුරු ප්‍රමාණය"
                className="flex-1 accent-[#8C2D19] dark:accent-[#D97757] cursor-pointer"
              />

              <button
                type="button"
                disabled={fontSizePx >= 22}
                onClick={() => onChangeFontSize(Math.min(22, fontSizePx + 1))}
                aria-label="අකුරු විශාල කරන්න"
                className="w-11 h-10 border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1915] hover:border-[#8C2D19] dark:hover:border-[#D97757] text-base font-semibold text-stone-800 dark:text-stone-200 disabled:opacity-35 disabled:cursor-default transition-colors"
              >
                A<sup>+</sup>
              </button>
            </div>

            <div className="p-3 border border-dashed border-stone-300 dark:border-stone-700 bg-[#F5F1E8]/70 dark:bg-[#13110E] font-editorial text-sm text-stone-800 dark:text-stone-200">
              සීලය නිවැරදි ව දැනගත් විට එය සැකයකින් තොර ව රැකගත හැකි ය.
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
};
