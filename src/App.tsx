import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ListChecks,
  Menu,
  MessageSquareText,
  ScrollText,
  Search,
  Settings,
} from 'lucide-react';
import { buildPhase1Corpus, PLANNED_VINAYA_EXPANSION } from './data/corpus';
import type {
  DisplayMode,
  PreceptTab,
  VinayaSection,
} from './types/vinaya';
import { NavigationPane } from './components/NavigationPane';
import { ParagraphCard } from './components/ParagraphCard';
import { SaptadasakaraTable } from './components/SaptadasakaraTable';
import { SearchModal } from './components/SearchModal';
import { SettingsSheet, type ReaderThemeId } from './components/SettingsSheet';

const SOURCE_ASSET_PATH = `${import.meta.env.BASE_URL}assets/aistudio/_______________-____________-________ab402637.md`;

const STORAGE_KEYS = {
  theme: 'kkh_theme_v1',
  fontSize: 'kkh_font_size_v1',
  activeSection: 'kkh_active_section_v1',
};

export default function App() {
  const [sections, setSections] = React.useState<VinayaSection[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);

  const [activeSectionId, setActiveSectionId] = React.useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.activeSection) || 'parajika-1';
  });
  const [activeTab, setActiveTab] = React.useState<PreceptTab>('pali');
  const [isOverviewMode, setIsOverviewMode] = React.useState<boolean>(false);
  const [activeSubtitleId, setActiveSubtitleId] = React.useState<string>('');
  const [focusedParagraphId, setFocusedParagraphId] = React.useState<string | null>(null);
  const [pendingScrollId, setPendingScrollId] = React.useState<string | null>(null);
  const [activeSearchHighlight, setActiveSearchHighlight] = React.useState<string | undefined>(undefined);

  const displayMode: DisplayMode = 'pali_sinhala';
  const showSemanticHighlights = true;

  const [isHomeChainPaliOpen, setIsHomeChainPaliOpen] = React.useState(false);

  // All subtitle sections start collapsed by default and reset to collapsed when leaving a page/tab
  const [expandedSubtitles, setExpandedSubtitles] = React.useState<Record<string, boolean>>({});

  const [theme, setTheme] = React.useState<ReaderThemeId>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'dark' || saved === 'night') return 'night';
    if (saved === 'cream' || saved === 'mint' || saved === 'sky') return saved;
    return 'parchment';
  });

  const [fontSizePx, setFontSizePx] = React.useState<number>(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEYS.fontSize));
    if (Number.isFinite(saved) && saved >= 13 && saved <= 22) {
      return saved;
    }
    return 16;
  });

  const [isMobileNavOpen, setIsMobileNavOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);

  React.useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (theme === 'night') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  React.useEffect(() => {
    document.documentElement.style.fontSize = `${fontSizePx}px`;
    localStorage.setItem(STORAGE_KEYS.fontSize, String(fontSizePx));
  }, [fontSizePx]);

  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.activeSection, activeSectionId);
  }, [activeSectionId]);

  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(SOURCE_ASSET_PATH)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`පාළි මූල ගොනුව පූරණය කළ නොහැකි විය (${res.status})`);
        }
        return res.text();
      })
      .then((md) => {
        if (cancelled) return;
        const built = buildPhase1Corpus(md);
        setSections(built);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(err instanceof Error ? err.message : 'මූලාශ්‍ර ගොනුව පූරණය අසාර්ථක විය');
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (!isEditing && e.key === '/') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentSection = React.useMemo(() => {
    return sections.find((s) => s.id === activeSectionId) || sections[0];
  }, [sections, activeSectionId]);

  const isTabbedSection = Boolean(
    currentSection?.saptadasakara && currentSection.saptadasakara.length > 0
  );

  React.useEffect(() => {
    if (currentSection && currentSection.subtitles.length > 0) {
      setActiveSubtitleId(currentSection.subtitles[0].id);
    }
  }, [currentSection?.id]);

  // Execute pending scroll reliably after section / tab switch mounts DOM nodes
  React.useEffect(() => {
    if (!pendingScrollId || isOverviewMode) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(`para-${pendingScrollId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setPendingScrollId(null);
      }
    }, 60);
    return () => clearTimeout(timer);
  }, [pendingScrollId, activeSectionId, activeTab, isOverviewMode, currentSection]);

  const touchSwipeRef = React.useRef<{
    x: number;
    y: number;
    skip: boolean;
  } | null>(null);

  const mouseDragRef = React.useRef<{
    x: number;
    y: number;
    time: number;
    skip: boolean;
  } | null>(null);

  const wheelSwipeRef = React.useRef<{
    accumX: number;
    lastTime: number;
    cooldownUntil: number;
  }>({ accumX: 0, lastTime: 0, cooldownUntil: 0 });

  const isInsideHorizontalScroller = (target: EventTarget | null) => {
    const el = target as HTMLElement | null;
    const scroller = el?.closest('.overflow-x-auto') as HTMLElement | null;
    return Boolean(scroller && scroller.scrollWidth > scroller.clientWidth + 4);
  };

  const switchPreceptTab = (nextTab: PreceptTab) => {
    if (nextTab === activeTab) return;
    setActiveTab(nextTab);
    setExpandedSubtitles({});
    if (window.scrollY > 140) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const stepPreceptTab = (direction: 1 | -1) => {
    const tabOrder: PreceptTab[] = ['pali', 'kankha', 'saptadasakara'];
    const currentIdx = tabOrder.indexOf(activeTab);
    const nextIdx = currentIdx + direction;
    if (nextIdx >= 0 && nextIdx < tabOrder.length) {
      switchPreceptTab(tabOrder[nextIdx]);
    }
  };

  React.useEffect(() => {
    if (!currentSection || isOverviewMode) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const subId = entry.target.getAttribute('data-subtitle-id');
            if (subId) setActiveSubtitleId(subId);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    currentSection.subtitles.forEach((sub) => {
      const el = document.getElementById(`sub-${sub.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [currentSection, activeTab, isOverviewMode]);

  const resolveTabForParagraph = (
    section: VinayaSection | undefined,
    paragraphId: string
  ): PreceptTab | null => {
    if (!section?.saptadasakara) return null;
    const para = section.paragraphs.find((p) => p.id === paragraphId);
    if (!para) return null;
    return para.sourceType === 'kankhavitarani' ? 'kankha' : 'pali';
  };

  const jumpToParagraph = (
    sectionId: string,
    paragraphId: string,
    highlightQuery?: string
  ) => {
    const targetSection = sections.find((s) => s.id === sectionId);
    if (sectionId !== activeSectionId) {
      setActiveSectionId(sectionId);
    }
    setIsOverviewMode(false);

    const targetTab = resolveTabForParagraph(targetSection, paragraphId);
    if (targetTab) {
      setActiveTab(targetTab);
    }

    if (targetSection) {
      const ownerSub = targetSection.subtitles.find((sub) =>
        sub.paragraphIds.includes(paragraphId)
      );
      if (ownerSub) {
        setExpandedSubtitles({ [ownerSub.id]: true });
        setActiveSubtitleId(ownerSub.id);
      } else {
        setExpandedSubtitles({});
      }
    }

    setFocusedParagraphId(paragraphId);
    setActiveSearchHighlight(highlightQuery);
    setPendingScrollId(paragraphId);
  };

  const handleSelectSection = (sectionId: string, initialTab?: PreceptTab) => {
    setIsOverviewMode(false);
    setExpandedSubtitles({});
    setActiveSectionId(sectionId);
    if (initialTab) {
      setActiveTab(initialTab);
    } else {
      const targetSec = sections.find((s) => s.id === sectionId);
      if (targetSec?.saptadasakara) {
        setActiveTab('pali');
      }
    }
    setFocusedParagraphId(null);
    setActiveSearchHighlight(undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubtitle = (
    sectionId: string,
    subtitleId: string,
    firstParagraphId: string,
    tabGroup?: 'pali' | 'kankha'
  ) => {
    setIsOverviewMode(false);
    if (sectionId !== activeSectionId) {
      setActiveSectionId(sectionId);
    }
    if (tabGroup) {
      setActiveTab(tabGroup);
    }
    setExpandedSubtitles({ [subtitleId]: true });
    setActiveSubtitleId(subtitleId);
    if (firstParagraphId) {
      setFocusedParagraphId(firstParagraphId);
      setPendingScrollId(firstParagraphId);
    }
  };

  const handleSelectSaptadasakara = (sectionId: string) => {
    setIsOverviewMode(false);
    setExpandedSubtitles({});
    if (sectionId !== activeSectionId) {
      setActiveSectionId(sectionId);
    }
    setActiveTab('saptadasakara');
    setFocusedParagraphId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSearchResult = (
    sectionId: string,
    paragraphId: string,
    query: string
  ) => {
    jumpToParagraph(sectionId, paragraphId, query);
  };

  const toggleSubtitleExpand = (subtitleId: string) => {
    setExpandedSubtitles((prev) => ({ ...prev, [subtitleId]: !prev[subtitleId] }));
  };

  const visibleSubtitles = React.useMemo(() => {
    if (!currentSection) return [];
    if (!isTabbedSection) return currentSection.subtitles;
    if (activeTab === 'pali') {
      return currentSection.subtitles.filter((s) => s.tabGroup === 'pali');
    }
    if (activeTab === 'kankha') {
      return currentSection.subtitles.filter((s) => s.tabGroup === 'kankha');
    }
    return [];
  }, [currentSection, isTabbedSection, activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--reader-bg)] text-[#1C1917] dark:text-[#EAE4D9] transition-colors">
      {/* 3-Zone Sticky Top Header (Single Row) */}
      <header className="sticky top-0 z-40 h-14 border-b border-stone-200 dark:border-stone-800 bg-[var(--reader-bg)]/95 backdrop-blur-sm no-print">
        <div className="max-w-[1440px] mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-3">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileNavOpen(true)}
              aria-label="පටුන විවෘත කරන්න"
              className="lg:hidden p-1.5 -ml-1 text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setExpandedSubtitles({});
                setIsOverviewMode(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display text-lg sm:text-xl font-semibold tracking-tight text-stone-950 dark:text-stone-50 whitespace-nowrap shrink-0 hover:text-[#8C2D19] dark:hover:text-[#E58D6E] transition-colors"
            >
              භික්ඛුපාතිමොක්ඛ
            </button>
          </div>

          {/* Zone 2: Concise Section Links */}
          <nav
            aria-label="ප්‍රධාන විනය කොටස්"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 overflow-x-auto min-w-0"
          >
            {sections.map((sec) => {
              const active = !isOverviewMode && sec.id === activeSectionId;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSelectSection(sec.id)}
                  className={`px-2 py-1.5 text-xs lg:text-[13px] whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'border-[#8C2D19] dark:border-[#D97757] text-[#8C2D19] dark:text-[#F5C7B8] font-medium'
                      : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
                  }`}
                >
                  {sec.shortLabel}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Search & Settings Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 border border-stone-300 dark:border-stone-700 bg-[#F4EFE6] dark:bg-[#1B1814] hover:border-[#8C2D19] dark:hover:border-[#D97757] text-xs text-stone-800 dark:text-stone-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5 text-[#8C2D19] dark:text-[#D97757]" />
              <span>සොයන්න</span>
              <span className="hidden sm:inline font-mono text-[10px] text-stone-400 dark:text-stone-500">
                ⌘K
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              aria-label="සැකසුම්"
              title="සැකසුම්"
              className="p-2 border border-stone-300 dark:border-stone-700 bg-[#F4EFE6] dark:bg-[#1B1814] hover:border-[#8C2D19] dark:hover:border-[#D97757] text-stone-700 dark:text-stone-200 transition-colors shrink-0"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace: Navigation Pane + Reading Canvas */}
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex">
        <NavigationPane
          sections={sections}
          plannedSections={PLANNED_VINAYA_EXPANSION}
          activeSectionId={activeSectionId}
          activeSubtitleId={activeSubtitleId}
          activeTab={activeTab}
          isOverviewMode={isOverviewMode}
          onSelectOverview={() => {
            setExpandedSubtitles({});
            setIsOverviewMode(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectSection={handleSelectSection}
          onSelectSubtitle={handleSelectSubtitle}
          onSelectSaptadasakara={handleSelectSaptadasakara}
          isOpenMobile={isMobileNavOpen}
          onCloseMobile={() => setIsMobileNavOpen(false)}
        />

        <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-10 py-6 sm:py-9">
          {loading ? (
            <div className="max-w-3xl mx-auto py-16 text-center space-y-3">
              <div className="font-display text-2xl text-stone-700 dark:text-stone-300">
                භික්ඛුපාතිමොක්ඛ පෙළ හා අටුවාව පූරණය වෙමින් පවතී…
              </div>
              <p className="text-xs text-stone-500">
                කථාවස්තු, සිකපද පැනවීම් හා අටුවා වගු සැකසෙමින් පවතී
              </p>
            </div>
          ) : loadError ? (
            <div className="max-w-2xl mx-auto p-6 border border-red-300 dark:border-red-900 bg-red-50/70 dark:bg-red-950/30 text-sm text-red-900 dark:text-red-200">
              {loadError}
            </div>
          ) : isOverviewMode ? (
            /* මුල් පිටුව — භික්ඛුපාතිමොක්ඛ අධ්‍යයන දළ සටහන */
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Hero Header */}
              <section className="pb-6 border-b border-stone-300 dark:border-stone-700 space-y-3">
                <div className="font-mono text-xs text-[#8C2D19] dark:text-[#E58D6E]">
                  විනයපිටකෙ · භික්ඛුපාතිමොක්ඛපාළි
                </div>
                <h1 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-semibold leading-snug text-stone-950 dark:text-stone-50">
                  භික්ඛුපාතිමොක්ඛ අධ්‍යයනය
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300 max-w-3xl">
                  ත්‍රිපිටක විනය පිටකයේ මූල කථාවස්තු, ශික්ෂාපද පැනවීම් හා පදභාජනය සමඟ
                  කඞ්ඛාවිතරණී අට්ඨකථාව, සමන්තපාසාදිකා (Sp.) අවසන් විනිශ්චයන් සහ සප්තදසාකාරය
                  පහසුවෙන් අධ්‍යයනය කිරීම සඳහා පහත කොටසක් තෝරා ගන්න.
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500 dark:text-stone-400 pt-1">
                  <span>කථාවස්තුව</span>
                  <span aria-hidden="true">·</span>
                  <span>කඞ්ඛාවිතරණී</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5 text-purple-800 dark:text-purple-300 font-medium">
                    <span className="w-2 h-2 bg-purple-700 dark:bg-purple-400 inline-block" />
                    Sp. සමන්තපාසාදිකා අවසන් විනිශ්චයන්
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>සප්තදසාකාරය</span>
                </div>
              </section>

              {/* Continue Reading Card */}
              {currentSection && (
                <button
                  type="button"
                  onClick={() => handleSelectSection(currentSection.id)}
                  className="w-full text-left border border-[#8C2D19]/35 dark:border-[#D97757]/40 bg-[#F7F1E8]/85 dark:bg-[#1C1713] hover:border-[#8C2D19] dark:hover:border-[#D97757] p-4 sm:p-5 flex items-center justify-between gap-4 transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-9 h-9 flex items-center justify-center bg-[#8C2D19] dark:bg-[#D97757] text-white dark:text-[#12100E] shrink-0">
                      <BookOpen className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] text-stone-500 dark:text-stone-400">
                        පසුගිය අධ්‍යයනය ඉදිරියට
                      </div>
                      <div className="font-display text-base sm:text-lg font-semibold text-stone-950 dark:text-stone-50 truncate group-hover:text-[#8C2D19] dark:group-hover:text-[#E58D6E]">
                        {currentSection.title}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8C2D19] dark:text-[#D97757] shrink-0" />
                </button>
              )}

              {/* What is the Vinaya for? (Parivāra 366 — Causal Progression) */}
              <section className="border border-stone-200 dark:border-stone-800 bg-white/90 dark:bg-[#171411] p-5 sm:p-6 space-y-4">
                <div className="space-y-1.5">
                  <h2 className="font-display text-xl font-semibold text-stone-950 dark:text-stone-50">
                    විනය කුමක් සඳහා ද?
                  </h2>
                  <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    සීලය නිවැරදි ව දැනගත් විට එය සැකයකින් තොර ව රැකගත හැකි ය. <strong>කඞ්ඛාවිතරණී</strong> (සැකය තරණය කරවන) යන නාමයේ අර්ථය ද එය යි. සැක හා පසුතැවිල්ල නැති සිතෙහි ප්‍රමෝදය, ප්‍රීතිය හා සමාධිය පිළිවෙළින් උපදී:
                  </p>
                </div>

                <ol className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs">
                  {[
                    'විනය',
                    'සංවරය',
                    'නොපසුතැවීම',
                    'ප්‍රමෝදය',
                    'ප්‍රීතිය',
                    'පස්සද්ධිය',
                    'සැපය',
                    'සමාධිය',
                    'යථාභූත ඥානදර්ශනය',
                    'නිබ්බිදාව',
                    'විරාගය',
                    'විමුක්තිය',
                    'විමුක්ති ඥානදර්ශනය',
                    'අනුපාදා පරිනිර්වාණය',
                  ].map((step, idx) => (
                    <li
                      key={step}
                      className="border border-stone-200/90 dark:border-stone-800 bg-[#FAF7F2] dark:bg-[#14110E] px-2.5 py-2 flex items-baseline gap-2"
                    >
                      <span className="font-mono text-[10px] text-[#8C2D19] dark:text-[#E58D6E] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-stone-800 dark:text-stone-200 font-medium leading-snug">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="border-t border-stone-200/80 dark:border-stone-800/80 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsHomeChainPaliOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-[#8C2D19] dark:hover:text-[#E58D6E]"
                  >
                    {isHomeChainPaliOpen ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                    <span>පාළි පාඨය (පරිවාරපාළි 366)</span>
                  </button>
                  {isHomeChainPaliOpen && (
                    <p className="mt-2.5 p-3.5 border border-stone-200 dark:border-stone-800 bg-[#F6F2E9]/75 dark:bg-[#13110E] font-sinhala text-[0.95rem] text-stone-800 dark:text-stone-200 leading-relaxed">
                      විනයො සංවරත්ථාය, සංවරො අවිප්පටිසාරත්ථාය, අවිප්පටිසාරො පාමොජ්ජත්ථාය, පාමොජ්ජං පීතත්ථාය, පීති පස්සද්ධත්ථාය, පස්සද්ධි සුඛත්ථාය, සුඛං සමාධත්ථාය, සමාධි යථාභූතඤාණදස්සනත්ථාය, යථාභූතඤාණදස්සනං නිබ්බිදත්ථාය, නිබ්බිදා විරාගත්ථාය, විරාගො විමුත්තත්ථාය, විමුත්ති විමුත්තිඤාණදස්සනත්ථාය, විමුත්තිඤාණදස්සනං අනුපාදාපරිනිබ්බානත්ථාය.
                    </p>
                  )}
                </div>
              </section>

              {/* නිදානුද්දෙසො */}
              {sections
                .filter((s) => s.id === 'nidana')
                .map((nidanaSec) => (
                  <div
                    key={nidanaSec.id}
                    className="border border-stone-300 dark:border-stone-700 bg-white/90 dark:bg-[#171411] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="font-mono text-xs text-[#8C2D19] dark:text-[#E58D6E]">
                        {nidanaSec.numberLabel}
                      </div>
                      <h2 className="font-display text-xl font-semibold text-stone-950 dark:text-stone-50">
                        {nidanaSec.title}
                      </h2>
                      <p className="text-sm text-stone-600 dark:text-stone-400">
                        {nidanaSec.navSubtitle} · කොටස් {nidanaSec.paragraphs.length}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectSection(nidanaSec.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#8C2D19] hover:bg-[#732312] dark:bg-[#D97757] dark:text-[#12100E] text-white text-xs font-medium whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      <span>කියවන්න</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

              {/* පාරාජිකුද්දෙසො */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
                  <h2 className="font-display text-xl font-semibold text-stone-950 dark:text-stone-50">
                    පාරාජිකුද්දෙසො — පරාජයට පත් කරවන ඇවැත් 4
                  </h2>
                  <span className="font-mono text-xs text-stone-500">ශික්ෂාපද 1–4</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {sections
                    .filter((s) => s.id.startsWith('parajika-'))
                    .map((sec) => (
                      <div
                        key={sec.id}
                        className="border border-stone-300 dark:border-stone-700 bg-white/90 dark:bg-[#171411] p-4 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2.5">
                            <span className="w-7 h-7 flex items-center justify-center bg-[#8C2D19] dark:bg-[#D97757] text-white dark:text-[#12100E] font-mono text-xs font-bold tabular-nums shrink-0">
                              {sec.preceptNumber}
                            </span>
                            <div className="min-w-0">
                              <h3 className="font-display text-base font-semibold text-stone-950 dark:text-stone-50 leading-snug">
                                {sec.title}
                              </h3>
                            </div>
                          </div>
                          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-2">
                            {sec.overview}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-200/70 dark:border-stone-800/70">
                          {sec.saptadasakara ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleSelectSection(sec.id, 'pali')}
                                className="px-2.5 py-1.5 bg-[#8C2D19] text-white dark:bg-[#D97757] dark:text-[#12100E] text-xs font-medium hover:opacity-90"
                              >
                                කථාවස්තුව
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectSection(sec.id, 'kankha')}
                                className="px-2.5 py-1.5 border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-medium hover:border-[#8C2D19]"
                              >
                                කඞ්ඛාවිතරණී
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectSection(sec.id, 'saptadasakara')}
                                className="px-2.5 py-1.5 border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-medium hover:border-[#8C2D19]"
                              >
                                සප්තදසාකාරය
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleSelectSection(sec.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-stone-300 dark:border-stone-700 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-[#8C2D19] dark:hover:border-[#D97757]"
                            >
                              <span>කියවන්න</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* සඞ්ඝාදිසෙසුද්දෙසො */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
                  <h2 className="font-display text-xl font-semibold text-stone-950 dark:text-stone-50">
                    සඞ්ඝාදිසෙසුද්දෙසො — සංඝයා ඇසුරෙන් පිරිසිදු වන ඇවැත් 13
                  </h2>
                  <span className="font-mono text-xs text-stone-500">ශික්ෂාපද 1–13</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {sections
                    .filter((s) => s.id.startsWith('sanghadisesa-'))
                    .map((sec) => (
                      <div
                        key={sec.id}
                        className="border border-stone-300 dark:border-stone-700 bg-white/90 dark:bg-[#171411] p-4 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2.5">
                            <span className="w-7 h-7 flex items-center justify-center bg-[#8C2D19] dark:bg-[#D97757] text-white dark:text-[#12100E] font-mono text-xs font-bold tabular-nums shrink-0">
                              {sec.preceptNumber}
                            </span>
                            <div className="min-w-0">
                              <h3 className="font-display text-base font-semibold text-stone-950 dark:text-stone-50 leading-snug">
                                {sec.title}
                              </h3>
                            </div>
                          </div>
                          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-2">
                            {sec.overview}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-200/70 dark:border-stone-800/70">
                          {sec.saptadasakara ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleSelectSection(sec.id, 'pali')}
                                className="px-2.5 py-1.5 bg-[#8C2D19] text-white dark:bg-[#D97757] dark:text-[#12100E] text-xs font-medium hover:opacity-90"
                              >
                                කථාවස්තුව
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectSection(sec.id, 'kankha')}
                                className="px-2.5 py-1.5 border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-medium hover:border-[#8C2D19]"
                              >
                                කඞ්ඛාවිතරණී
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectSection(sec.id, 'saptadasakara')}
                                className="px-2.5 py-1.5 border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-medium hover:border-[#8C2D19]"
                              >
                                සප්තදසාකාරය
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleSelectSection(sec.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-stone-300 dark:border-stone-700 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-[#8C2D19] dark:hover:border-[#D97757]"
                            >
                              <span>කියවන්න</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Pātimokkha Directory Roadmap */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
                  <h2 className="font-display text-xl font-semibold text-stone-950 dark:text-stone-50">
                    පාතිමොක්ඛ ව්‍යුහය
                  </h2>
                  <span className="text-xs text-stone-500">ඉදිරි අංශ</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {PLANNED_VINAYA_EXPANSION.map((item) => (
                    <div
                      key={item.id}
                      className="border border-stone-200 dark:border-stone-800 bg-white/65 dark:bg-[#151210] p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-stone-500 dark:text-stone-400">
                        <span>{item.numberLabel}</span>
                        <span className="tabular-nums">{item.ruleCount}</span>
                      </div>
                      <h3 className="font-display text-base font-semibold text-stone-900 dark:text-stone-100">
                        {item.title}
                      </h3>
                      <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : currentSection ? (
            <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
              {/* Clean Section Heading */}
              <section className="pb-4 border-b border-stone-300 dark:border-stone-700">
                <div className="flex items-start gap-3 sm:gap-4">
                  {currentSection.preceptNumber && (
                    <span className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center bg-[#8C2D19] dark:bg-[#D97757] text-white dark:text-[#12100E] font-display text-lg sm:text-xl font-bold tabular-nums shrink-0 mt-1">
                      {currentSection.preceptNumber}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-xs text-[#8C2D19] dark:text-[#E58D6E]">
                      {currentSection.numberLabel}
                    </div>
                    <h1 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold leading-snug text-stone-950 dark:text-stone-50 mt-1">
                      {currentSection.title}
                    </h1>
                  </div>
                </div>
              </section>

              {/* Sticky 3-Tab Switcher for Tabbed Precepts (කථාවස්තුව | කඞ්ඛාවිතරණී | සප්තදසාකාරය) */}
              {isTabbedSection && (
                <div className="sticky top-14 z-30 -mx-4 px-4 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10 py-2 bg-[var(--reader-bg)]/95 backdrop-blur-sm border-b border-stone-200/75 dark:border-stone-800/75 no-print">
                  <div
                    role="tablist"
                    aria-label="ශික්ෂාපද අධ්‍යයන අංශ"
                    className="grid grid-cols-3 border border-stone-300 dark:border-stone-700 bg-[#F4EFE6] dark:bg-[#191613] p-1 gap-1"
                  >
                    {(
                      [
                        {
                          id: 'pali' as PreceptTab,
                          label: 'කථාවස්තුව',
                          icon: ScrollText,
                        },
                        {
                          id: 'kankha' as PreceptTab,
                          label: 'කඞ්ඛාවිතරණී',
                          icon: MessageSquareText,
                        },
                        {
                          id: 'saptadasakara' as PreceptTab,
                          label: 'සප්තදසාකාරය',
                          icon: ListChecks,
                        },
                      ] as const
                    ).map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => switchPreceptTab(tab.id)}
                          className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-xs sm:text-sm transition-colors ${
                            isActive
                              ? 'bg-[#8C2D19] text-white dark:bg-[#D97757] dark:text-[#12100E] font-semibold'
                              : 'text-stone-700 dark:text-stone-300 hover:bg-white/60 dark:hover:bg-stone-800/45'
                          }`}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="whitespace-nowrap">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tab Content Area (supports touch swipe, trackpad horizontal slide, and quick mouse drag between tabs) */}
              <div
                onTouchStart={(e) => {
                  if (!isTabbedSection || e.touches.length !== 1) return;
                  touchSwipeRef.current = {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY,
                    skip: isInsideHorizontalScroller(e.target),
                  };
                }}
                onTouchEnd={(e) => {
                  if (!isTabbedSection || !touchSwipeRef.current || touchSwipeRef.current.skip) {
                    touchSwipeRef.current = null;
                    return;
                  }
                  const start = touchSwipeRef.current;
                  touchSwipeRef.current = null;
                  if (e.changedTouches.length !== 1) return;
                  const dx = e.changedTouches[0].clientX - start.x;
                  const dy = e.changedTouches[0].clientY - start.y;
                  if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
                  stepPreceptTab(dx < 0 ? 1 : -1);
                }}
                onWheel={(e) => {
                  if (!isTabbedSection || e.ctrlKey) return;
                  if (isInsideHorizontalScroller(e.target)) return;

                  const absX = Math.abs(e.deltaX);
                  const absY = Math.abs(e.deltaY);
                  if (absX < 2 || absX <= absY * 1.5) return;

                  const now = Date.now();
                  const state = wheelSwipeRef.current;
                  if (now < state.cooldownUntil) return;

                  if (now - state.lastTime > 260) {
                    state.accumX = 0;
                  }
                  state.accumX += e.deltaX;
                  state.lastTime = now;

                  if (Math.abs(state.accumX) >= 70) {
                    const dir: 1 | -1 = state.accumX > 0 ? 1 : -1;
                    state.accumX = 0;
                    state.cooldownUntil = now + 550;
                    stepPreceptTab(dir);
                  }
                }}
                onPointerDown={(e) => {
                  if (!isTabbedSection || e.pointerType !== 'mouse' || e.button !== 0) return;
                  const target = e.target as HTMLElement | null;
                  const isInteractive = Boolean(
                    target?.closest('button, a, input, textarea, select')
                  );
                  mouseDragRef.current = {
                    x: e.clientX,
                    y: e.clientY,
                    time: Date.now(),
                    skip: isInteractive || isInsideHorizontalScroller(e.target),
                  };
                }}
                onPointerUp={(e) => {
                  if (
                    !isTabbedSection ||
                    e.pointerType !== 'mouse' ||
                    !mouseDragRef.current ||
                    mouseDragRef.current.skip
                  ) {
                    mouseDragRef.current = null;
                    return;
                  }
                  const start = mouseDragRef.current;
                  mouseDragRef.current = null;
                  const elapsed = Date.now() - start.time;
                  const dx = e.clientX - start.x;
                  const dy = e.clientY - start.y;
                  if (elapsed > 450 || Math.abs(dx) < 85 || Math.abs(dx) <= Math.abs(dy) * 2.0) {
                    return;
                  }
                  window.getSelection()?.removeAllRanges();
                  stepPreceptTab(dx < 0 ? 1 : -1);
                }}
                onPointerCancel={() => {
                  mouseDragRef.current = null;
                }}
              >
                {isTabbedSection && activeTab === 'saptadasakara' && currentSection.saptadasakara ? (
                  <SaptadasakaraTable
                    key={currentSection.id}
                    title={currentSection.title}
                    items={currentSection.saptadasakara}
                    paliText={currentSection.saptadasakaraPali}
                    displayMode={displayMode}
                    showHighlights={showSemanticHighlights}
                  />
                ) : (
                  <div className="space-y-6">
                    {visibleSubtitles.map((sub, subIdx) => {
                      const subParagraphs = currentSection.paragraphs.filter((p) =>
                        sub.paragraphIds.includes(p.id)
                      );

                      if (subParagraphs.length === 0) return null;

                      const isSubExpanded = Boolean(expandedSubtitles[sub.id]);

                      return (
                        <section
                          key={sub.id}
                          id={`sub-${sub.id}`}
                          data-subtitle-id={sub.id}
                          className="scroll-mt-32 space-y-4"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSubtitleExpand(sub.id)}
                            aria-expanded={isSubExpanded}
                            className="w-full text-left pb-2.5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3 group hover:border-[#8C2D19]/50 dark:hover:border-[#D97757]/50 transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="font-mono text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
                                {String(subIdx + 1).padStart(2, '0')} · {sub.paliTitleSinhala}
                              </div>
                              <h2 className="font-display text-xl sm:text-2xl font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#8C2D19] dark:group-hover:text-[#E58D6E] mt-0.5 transition-colors">
                                {sub.title}
                              </h2>
                            </div>
                            {isSubExpanded ? (
                              <ChevronDown className="w-5 h-5 text-stone-400 dark:text-stone-500 group-hover:text-[#8C2D19] dark:group-hover:text-[#E58D6E] transition-colors shrink-0" />
                            ) : (
                              <ChevronRight className="w-5 h-5 text-stone-400 dark:text-stone-500 group-hover:text-[#8C2D19] dark:group-hover:text-[#E58D6E] transition-colors shrink-0" />
                            )}
                          </button>

                          {isSubExpanded && (
                            <div className="space-y-4">
                              {subParagraphs.map((para) => (
                                <ParagraphCard
                                  key={para.id}
                                  paragraph={para}
                                  displayMode={displayMode}
                                  showHighlights={showSemanticHighlights}
                                  isFocusedTarget={focusedParagraphId === para.id}
                                  searchHighlight={activeSearchHighlight}
                                />
                              ))}
                            </div>
                          )}
                        </section>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Next / Previous Section Navigation Footer */}
              <footer className="pt-6 border-t border-stone-300 dark:border-stone-700 flex flex-wrap items-center justify-between gap-4">
                {(() => {
                  const idx = sections.findIndex((s) => s.id === currentSection.id);
                  const prevSec = idx > 0 ? sections[idx - 1] : null;
                  const nextSec = idx >= 0 && idx < sections.length - 1 ? sections[idx + 1] : null;
                  return (
                    <>
                      <div>
                        {prevSec && (
                          <button
                            type="button"
                            onClick={() => handleSelectSection(prevSec.id)}
                            className="text-left group"
                          >
                            <div className="text-[11px] text-stone-500">← පෙර කොටස</div>
                            <div className="font-display text-base sm:text-lg font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#8C2D19] dark:group-hover:text-[#D97757]">
                              {prevSec.title}
                            </div>
                          </button>
                        )}
                      </div>
                      <div className="text-right">
                        {nextSec ? (
                          <button
                            type="button"
                            onClick={() => handleSelectSection(nextSec.id)}
                            className="text-right group"
                          >
                            <div className="text-[11px] text-stone-500">ඊළඟ කොටස →</div>
                            <div className="font-display text-base sm:text-lg font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#8C2D19] dark:group-hover:text-[#D97757]">
                              {nextSec.title}
                            </div>
                          </button>
                        ) : (
                          <div className="text-xs text-stone-500 dark:text-stone-400">
                            නිදානුද්දෙස, සතර පාරාජිකා හා තෙළෙස් සඞ්ඝාදිසෙස කණ්ඩය අවසානයි · මීළඟට අනියත කණ්ඩය
                          </div>
                        )}
                      </div>
                    </>
                  );
                })()}
              </footer>
            </div>
          ) : null}
        </main>
      </div>

      {/* Interactive Corpus Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        sections={sections}
        onClose={() => setIsSearchOpen(false)}
        onNavigateResult={handleNavigateSearchResult}
      />

      {/* Slide-over Settings Drawer */}
      <SettingsSheet
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        onChangeTheme={setTheme}
        fontSizePx={fontSizePx}
        onChangeFontSize={setFontSizePx}
      />
    </div>
  );
}
