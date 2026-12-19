import React from 'react';
import { BookOpen, ChevronDown, ChevronRight, Home, List, ListChecks, Lock, X } from 'lucide-react';
import type { PlannedSectionItem, PreceptTab, VinayaSection } from '../types/vinaya';

interface NavigationPaneProps {
  sections: VinayaSection[];
  plannedSections: PlannedSectionItem[];
  activeSectionId: string;
  activeSubtitleId: string;
  activeTab: PreceptTab;
  isOverviewMode: boolean;
  onSelectOverview: () => void;
  onSelectSection: (sectionId: string) => void;
  onSelectSubtitle: (
    sectionId: string,
    subtitleId: string,
    firstParagraphId: string,
    tabGroup?: 'pali' | 'kankha'
  ) => void;
  onSelectSaptadasakara: (sectionId: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const NavigationPane: React.FC<NavigationPaneProps> = ({
  sections,
  plannedSections,
  activeSectionId,
  activeSubtitleId,
  activeTab,
  isOverviewMode,
  onSelectOverview,
  onSelectSection,
  onSelectSubtitle,
  onSelectSaptadasakara,
  isOpenMobile,
  onCloseMobile,
}) => {
  const [parajikaGroupOpen, setParajikaGroupOpen] = React.useState(true);
  const [sanghadisesaGroupOpen, setSanghadisesaGroupOpen] = React.useState(false);
  const [futureGroupOpen, setFutureGroupOpen] = React.useState(false);
  const [expandedSubLists, setExpandedSubLists] = React.useState<Record<string, boolean>>({
    'parajika-1': true,
  });

  React.useEffect(() => {
    if (activeSectionId) {
      setExpandedSubLists((prev) => ({ ...prev, [activeSectionId]: true }));
      if (activeSectionId.startsWith('parajika-')) {
        setParajikaGroupOpen(true);
      } else if (activeSectionId.startsWith('sanghadisesa-')) {
        setSanghadisesaGroupOpen(true);
      }
    }
  }, [activeSectionId]);

  const nidanaSection = sections.find((s) => s.uddesaGroup === 'nidana' || s.id === 'nidana');
  const parajikaSections = sections.filter(
    (s) => s.uddesaGroup === 'parajika' || s.id.startsWith('parajika-')
  );
  const sanghadisesaSections = sections.filter(
    (s) => s.uddesaGroup === 'sanghadisesa' || s.id.startsWith('sanghadisesa-')
  );

  const toggleSubList = (sectionId: string) => {
    setExpandedSubLists((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  const renderSubtitleList = (sec: VinayaSection) => {
    const isSecActive = !isOverviewMode && sec.id === activeSectionId;
    const isOpen = expandedSubLists[sec.id] ?? isSecActive;
    if (!isOpen) return null;

    const hasTabbedSubs = sec.subtitles.some((s) => Boolean(s.tabGroup));

    const renderSubButton = (sub: VinayaSection['subtitles'][number], idx: number) => {
      const isSubActive =
        isSecActive &&
        sub.id === activeSubtitleId &&
        (!sec.saptadasakara ||
          (sub.tabGroup === 'pali' && activeTab === 'pali') ||
          (sub.tabGroup === 'kankha' && activeTab === 'kankha'));

      return (
        <button
          key={sub.id}
          type="button"
          onClick={() => {
            onSelectSubtitle(sec.id, sub.id, sub.paragraphIds[0] || '', sub.tabGroup);
            onCloseMobile();
          }}
          className={`w-full text-left px-2 py-1.5 text-[11.5px] leading-snug transition-colors flex items-start gap-1.5 ${
            isSubActive
              ? 'bg-[#8C2D19]/10 text-[#8C2D19] dark:bg-[#D97757]/15 dark:text-[#F5C7B8] font-medium'
              : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-200 hover:bg-stone-200/45 dark:hover:bg-stone-800/45'
          }`}
        >
          <span className="font-mono text-[10px] tabular-nums opacity-65 mt-0.5 shrink-0">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <span className="flex-1 min-w-0">{sub.title}</span>
        </button>
      );
    };

    if (!hasTabbedSubs) {
      return (
        <div className="mt-1 pl-6 space-y-0.5">
          {sec.subtitles.map((sub, idx) => renderSubButton(sub, idx))}
        </div>
      );
    }

    const paliSubs = sec.subtitles.filter((s) => s.tabGroup === 'pali');
    const kankhaSubs = sec.subtitles.filter((s) => s.tabGroup === 'kankha');

    return (
      <div className="mt-1 pl-6 space-y-2">
        {paliSubs.length > 0 && (
          <div className="space-y-0.5">
            <div className="px-2 pt-1 text-[10px] font-semibold tracking-wide text-stone-500 dark:text-stone-400">
              කථාවස්තුව
            </div>
            {paliSubs.map((sub, idx) => renderSubButton(sub, idx))}
          </div>
        )}

        {kankhaSubs.length > 0 && (
          <div className="space-y-0.5">
            <div className="px-2 pt-1 text-[10px] font-semibold tracking-wide text-stone-500 dark:text-stone-400">
              කඞ්ඛාවිතරණී
            </div>
            {kankhaSubs.map((sub, idx) => renderSubButton(sub, idx))}
          </div>
        )}

        {sec.saptadasakara && sec.saptadasakara.length > 0 && (
          <button
            type="button"
            onClick={() => {
              onSelectSaptadasakara(sec.id);
              onCloseMobile();
            }}
            className={`w-full text-left px-2 py-1.5 text-[11.5px] leading-snug transition-colors flex items-center gap-1.5 ${
              isSecActive && activeTab === 'saptadasakara'
                ? 'bg-[#8C2D19]/10 text-[#8C2D19] dark:bg-[#D97757]/15 dark:text-[#F5C7B8] font-medium'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-200 hover:bg-stone-200/45 dark:hover:bg-stone-800/45'
            }`}
          >
            <ListChecks className="w-3 h-3 shrink-0 text-[#8C2D19] dark:text-[#D97757]" />
            <span className="flex-1">සප්තදසාකාරය (ලක්ෂණ 17)</span>
          </button>
        )}
      </div>
    );
  };

  const navContent = (
    <div className="flex flex-col h-full">
      {/* Mobile Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-stone-200 dark:border-stone-800 bg-[#8C2D19] text-white dark:bg-[#1E1915] dark:text-stone-100 lg:hidden">
        <span className="font-display text-sm font-semibold tracking-wide">පටුන</span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="පටුන වසන්න"
          className="p-1 text-white/80 hover:text-white dark:text-stone-400 dark:hover:text-stone-100"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Top View Mode Strip: මුල් පිටුව | පටුන */}
      <div className="grid grid-cols-2 border-b border-stone-200 dark:border-stone-800 bg-[#FBF9F5] dark:bg-[#161310] shrink-0">
        <button
          type="button"
          onClick={() => {
            onSelectOverview();
            onCloseMobile();
          }}
          className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 text-xs transition-colors border-b-2 ${
            isOverviewMode
              ? 'border-[#8C2D19] dark:border-[#D97757] bg-[#F5EFE6]/70 dark:bg-[#1F1A15] text-[#8C2D19] dark:text-[#F5C7B8] font-semibold'
              : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
          }`}
        >
          <span className="w-6 h-6 flex items-center justify-center border border-stone-300/80 dark:border-stone-700 bg-white/70 dark:bg-[#12100E]">
            <Home className="w-3.5 h-3.5" />
          </span>
          <span className="whitespace-nowrap">මුල් පිටුව</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (isOverviewMode && sections[0]) {
              onSelectSection(activeSectionId || sections[0].id);
            }
          }}
          className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 text-xs transition-colors border-b-2 ${
            !isOverviewMode
              ? 'border-[#8C2D19] dark:border-[#D97757] bg-[#F5EFE6]/70 dark:bg-[#1F1A15] text-[#8C2D19] dark:text-[#F5C7B8] font-semibold'
              : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
          }`}
        >
          <span
            className={`w-6 h-6 flex items-center justify-center border ${
              !isOverviewMode
                ? 'border-[#8C2D19] bg-[#8C2D19] text-white dark:border-[#D97757] dark:bg-[#D97757] dark:text-[#12100E]'
                : 'border-stone-300/80 dark:border-stone-700 bg-white/70 dark:bg-[#12100E]'
            }`}
          >
            <List className="w-3.5 h-3.5" />
          </span>
          <span className="whitespace-nowrap">පටුන</span>
        </button>
      </div>

      {/* Scrollable Navigation Hierarchy */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-4" aria-label="භික්ඛුපාතිමොක්ඛපාළි පටුන">
        <div>
          <div className="px-1.5 pb-2.5 text-xs font-semibold tracking-wide text-[#8C2D19] dark:text-[#E58D6E]">
            භික්ඛුපාතිමොක්ඛපාළි
          </div>

          {/* Standalone: නිදානුද්දෙසො */}
          {nidanaSection && (
            <div
              className={`mb-3 border transition-colors ${
                !isOverviewMode && activeSectionId === nidanaSection.id
                  ? 'border-[#8C2D19]/45 dark:border-[#D97757]/50 bg-[#F4EFE6]/85 dark:bg-[#1C1814]'
                  : 'border-stone-200 dark:border-stone-800 bg-[#FBF9F5]/80 dark:bg-[#161411] hover:border-stone-300 dark:hover:border-stone-700'
              }`}
            >
              <div className="flex items-start justify-between gap-1.5 p-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection(nidanaSection.id);
                    onCloseMobile();
                  }}
                  className="flex items-start gap-2.5 text-left flex-1 min-w-0"
                >
                  <span className="w-7 h-7 flex items-center justify-center bg-[#F3EAD9] dark:bg-[#252019] border border-stone-300/70 dark:border-stone-700 text-[#8C2D19] dark:text-[#E58D6E] shrink-0 mt-0.5">
                    <BookOpen className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-stone-900 dark:text-stone-100 leading-snug">
                      නිදානුද්දෙසො
                    </div>
                    <div className="text-[11px] text-stone-500 dark:text-stone-400 leading-snug mt-0.5">
                      {nidanaSection.navSubtitle}
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => toggleSubList(nidanaSection.id)}
                  aria-label="නිදාන උප මාතෘකා"
                  className="p-1 text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 shrink-0"
                >
                  {expandedSubLists[nidanaSection.id] ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              {expandedSubLists[nidanaSection.id] && (
                <div className="px-2 pb-2.5 border-t border-stone-200/70 dark:border-stone-800/70 pt-1">
                  {renderSubtitleList(nidanaSection)}
                </div>
              )}
            </div>
          )}

          {/* Grouped Card: [4] පාරාජිකුද්දෙසො */}
          <div className="border border-stone-200 dark:border-stone-800 bg-[#FBF9F5]/85 dark:bg-[#171411]">
            <button
              type="button"
              onClick={() => setParajikaGroupOpen((prev) => !prev)}
              className="w-full flex items-center justify-between gap-2 p-2.5 text-left hover:bg-[#F3ECE1]/60 dark:hover:bg-[#1F1A15] transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-7 h-7 flex items-center justify-center bg-[#8C2D19] dark:bg-[#D97757] text-white dark:text-[#12100E] font-mono text-xs font-bold tabular-nums shrink-0">
                  {parajikaSections.length}
                </span>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-stone-950 dark:text-stone-50 leading-snug">
                    පාරාජිකුද්දෙසො
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-stone-400 leading-snug">
                    පරාජයට පත් කරවන ඇවැත් 4
                  </div>
                </div>
              </div>
              {parajikaGroupOpen ? (
                <ChevronDown className="w-4 h-4 text-stone-500 shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-stone-500 shrink-0" />
              )}
            </button>

            {parajikaGroupOpen && (
              <div className="border-t border-stone-200/80 dark:border-stone-800/80 p-2 space-y-1">
                {parajikaSections.map((sec, idx) => {
                  const isSecActive = !isOverviewMode && sec.id === activeSectionId;
                  const isSubOpen = expandedSubLists[sec.id] ?? isSecActive;
                  const num = sec.preceptNumber || idx + 1;

                  return (
                    <div
                      key={sec.id}
                      className={`transition-colors ${
                        isSecActive
                          ? 'bg-[#F3EAD9]/80 dark:bg-[#221C16] border border-[#8C2D19]/30 dark:border-[#D97757]/35'
                          : 'border border-transparent hover:bg-stone-200/40 dark:hover:bg-stone-800/35'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1 px-2 py-2">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectSection(sec.id);
                            onCloseMobile();
                          }}
                          className="flex items-start gap-2.5 text-left flex-1 min-w-0"
                        >
                          <span
                            className={`font-mono text-xs font-bold tabular-nums mt-0.5 w-4 shrink-0 ${
                              isSecActive
                                ? 'text-[#8C2D19] dark:text-[#E58D6E]'
                                : 'text-[#8C2D19]/80 dark:text-[#D97757]/80'
                            }`}
                          >
                            {num}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div
                              className={`text-[12.5px] leading-snug ${
                                isSecActive
                                  ? 'font-semibold text-stone-950 dark:text-stone-50'
                                  : 'font-medium text-stone-800 dark:text-stone-200'
                              }`}
                            >
                              {sec.title}
                            </div>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleSubList(sec.id)}
                          aria-label={`${sec.shortLabel} උප මාතෘකා`}
                          className="p-0.5 text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 shrink-0 mt-0.5"
                        >
                          {isSubOpen ? (
                            <ChevronDown className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      {isSubOpen && <div className="pb-2 pr-2">{renderSubtitleList(sec)}</div>}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Grouped Card: [13] සඞ්ඝාදිසෙසුද්දෙසො */}
          {sanghadisesaSections.length > 0 && (
            <div className="mt-3 border border-stone-200 dark:border-stone-800 bg-[#FBF9F5]/85 dark:bg-[#171411]">
              <button
                type="button"
                onClick={() => setSanghadisesaGroupOpen((prev) => !prev)}
                className="w-full flex items-center justify-between gap-2 p-2.5 text-left hover:bg-[#F3ECE1]/60 dark:hover:bg-[#1F1A15] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 flex items-center justify-center bg-[#8C2D19] dark:bg-[#D97757] text-white dark:text-[#12100E] font-mono text-xs font-bold tabular-nums shrink-0">
                    {sanghadisesaSections.length}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold text-stone-950 dark:text-stone-50 leading-snug">
                      සඞ්ඝාදිසෙසුද්දෙසො
                    </div>
                    <div className="text-[11px] text-stone-500 dark:text-stone-400 leading-snug">
                      සංඝයා ඇසුරෙන් පිරිසිදු වන ඇවැත් 13
                    </div>
                  </div>
                </div>
                {sanghadisesaGroupOpen ? (
                  <ChevronDown className="w-4 h-4 text-stone-500 shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-stone-500 shrink-0" />
                )}
              </button>

              {sanghadisesaGroupOpen && (
                <div className="border-t border-stone-200/80 dark:border-stone-800/80 p-2 space-y-1">
                  {sanghadisesaSections.map((sec, idx) => {
                    const isSecActive = !isOverviewMode && sec.id === activeSectionId;
                    const isSubOpen = expandedSubLists[sec.id] ?? isSecActive;
                    const num = sec.preceptNumber || idx + 1;

                    return (
                      <div
                        key={sec.id}
                        className={`transition-colors ${
                          isSecActive
                            ? 'bg-[#F3EAD9]/80 dark:bg-[#221C16] border border-[#8C2D19]/30 dark:border-[#D97757]/35'
                            : 'border border-transparent hover:bg-stone-200/40 dark:hover:bg-stone-800/35'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1 px-2 py-2">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectSection(sec.id);
                              onCloseMobile();
                            }}
                            className="flex items-start gap-2.5 text-left flex-1 min-w-0"
                          >
                            <span
                              className={`font-mono text-xs font-bold tabular-nums mt-0.5 w-5 shrink-0 ${
                                isSecActive
                                  ? 'text-[#8C2D19] dark:text-[#E58D6E]'
                                  : 'text-[#8C2D19]/80 dark:text-[#D97757]/80'
                              }`}
                            >
                              {num}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div
                                className={`text-[12.5px] leading-snug ${
                                  isSecActive
                                    ? 'font-semibold text-stone-950 dark:text-stone-50'
                                    : 'font-medium text-stone-800 dark:text-stone-200'
                                }`}
                              >
                                {sec.title}
                              </div>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleSubList(sec.id)}
                            aria-label={`${sec.shortLabel} උප මාතෘකා`}
                            className="p-0.5 text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 shrink-0 mt-0.5"
                          >
                            {isSubOpen ? (
                              <ChevronDown className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        {isSubOpen && <div className="pb-2 pr-2">{renderSubtitleList(sec)}</div>}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Upcoming Pātimokkha Sections (Collapsed Cleanly by Default) */}
        <div className="pt-2 border-t border-stone-200 dark:border-stone-800">
          <button
            type="button"
            onClick={() => setFutureGroupOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-1.5 py-1.5 text-left text-xs font-medium text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"
          >
            <span>පාතිමොක්ඛ ඉදිරි අංශ ({plannedSections.length})</span>
            {futureGroupOpen ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>

          {futureGroupOpen && (
            <ul className="mt-1.5 space-y-1.5 px-1.5">
              {plannedSections.map((item) => (
                <li
                  key={item.id}
                  className="py-1.5 text-stone-500 dark:text-stone-500 border-b border-stone-200/50 dark:border-stone-800/50 last:border-b-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px]">{item.numberLabel}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] opacity-75">
                      <Lock className="w-2.5 h-2.5" />
                      {item.ruleCount}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-stone-600 dark:text-stone-400 mt-0.5">
                    {item.title}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-72 xl:w-80 shrink-0 border-r border-stone-200 dark:border-stone-800 bg-[#F7F3EA]/70 dark:bg-[#151310] sticky top-14 h-[calc(100vh-3.5rem)] overflow-hidden">
        {navContent}
      </aside>

      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-stone-950/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <aside className="relative w-80 max-w-[86vw] h-full bg-[#FBF9F5] dark:bg-[#161411] border-r border-stone-200 dark:border-stone-800 shadow-2xl z-10">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
