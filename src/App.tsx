import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Crown, Flame, MessageCircle, SearchX, Swords } from 'lucide-react';
import {
  BIG_TOURNAMENTS,
  BR_TOURNAMENTS,
  CUSTOM_TOURNAMENTS,
  TOURNAMENTS,
} from './data/tournaments';
import { TOURNAMENT_CATEGORIES } from './data/categories';
import {
  EntryFeeOption,
  GameMode,
  LegalDocType,
  MatchFormat,
  PageView,
  Tournament,
  TournamentFilterState,
} from './types/tournament';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TournamentCard } from './components/TournamentCard';
import { CategoryCard } from './components/CategoryCard';
import { Filters } from './components/Filters';
import { TournamentDetails } from './components/TournamentDetails';
import { BRScoringLeaderboard } from './components/BRScoringLeaderboard';
import { KnockoutBracket } from './components/KnockoutBracket';
import { ArenaGallerySection } from './components/ArenaGallerySection';
import { AboutSection } from './components/AboutSection';
import { RulesPage } from './components/RulesPage';
import { ReportAndAppealsPage } from './components/ReportAndAppealsPage';
import { AdminPanelPage } from './components/AdminPanelPage';
import { FollowUsSection } from './components/FollowUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { buildSupportWhatsAppUrl } from './utils/whatsapp';

const INITIAL_FILTERS: TournamentFilterState = {
  search: '',
  category: 'All',
  matchFormat: 'All',
  gameMode: 'All',
  entryFee: 'All',
};

const CUSTOM_FORMAT_TABS: Array<MatchFormat | 'All'> = ['All', '1 vs 1', '2 vs 2', '4 vs 4'];
const CUSTOM_MODE_TABS: Array<GameMode | 'All'> = ['All', 'Headshot Only', 'Head + Body'];
const CUSTOM_FEE_TABS: Array<EntryFeeOption | 'All'> = [
  'All',
  '₹50',
  '₹100',
  '₹200',
  '₹500',
  '₹1,000',
];

export default function App() {
  // Default to Dark Mode (Black + Dark Red + Orange) while preserving user toggle preference
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('thetournax-theme');
    return saved !== 'light';
  });

  const [currentView, setCurrentView] = useState<PageView>('home');
  const [selectedTournamentId, setSelectedTournamentId] = useState<string>(TOURNAMENTS[0].id);
  const [filters, setFilters] = useState<TournamentFilterState>(INITIAL_FILTERS);
  const [customFormatTab, setCustomFormatTab] = useState<MatchFormat | 'All'>('1 vs 1');
  const [customModeTab, setCustomModeTab] = useState<GameMode | 'All'>('All');
  const [customFeeTab, setCustomFeeTab] = useState<EntryFeeOption | 'All'>('All');
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Sync Tailwind .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('thetournax-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('thetournax-theme', 'light');
    }
  }, [isDark]);

  const selectedTournament = useMemo(
    () => TOURNAMENTS.find((t) => t.id === selectedTournamentId) ?? TOURNAMENTS[0],
    [selectedTournamentId]
  );

  const homeCustomPreview = useMemo(() => {
    return CUSTOM_TOURNAMENTS.filter((t) => {
      if (customFormatTab !== 'All' && t.matchFormat !== customFormatTab) return false;
      if (customModeTab !== 'All' && t.gameMode !== customModeTab) return false;
      return true;
    }).slice(0, 6);
  }, [customFormatTab, customModeTab]);

  const filteredCustomTournaments = useMemo(() => {
    return CUSTOM_TOURNAMENTS.filter((t) => {
      if (customFormatTab !== 'All' && t.matchFormat !== customFormatTab) return false;
      if (customModeTab !== 'All' && t.gameMode !== customModeTab) return false;
      if (customFeeTab !== 'All' && t.entryFee !== customFeeTab) return false;
      return true;
    });
  }, [customFormatTab, customModeTab, customFeeTab]);

  const filteredAllTournaments = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return TOURNAMENTS.filter((t) => {
      if (filters.category !== 'All' && t.category !== filters.category) return false;
      if (filters.matchFormat !== 'All' && t.matchFormat !== filters.matchFormat) return false;
      if (filters.gameMode !== 'All' && t.gameMode !== filters.gameMode) return false;
      if (filters.entryFee !== 'All' && t.entryFee !== filters.entryFee) return false;
      if (
        q &&
        !t.name.toLowerCase().includes(q) &&
        !t.category.toLowerCase().includes(q) &&
        !t.matchFormat.toLowerCase().includes(q) &&
        !t.gameMode.toLowerCase().includes(q) &&
        !t.entryFee.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const relatedTournaments = useMemo(
    () =>
      TOURNAMENTS.filter(
        (t) => t.category === selectedTournament.category && t.id !== selectedTournament.id
      ).slice(0, 3),
    [selectedTournament]
  );

  useEffect(() => {
    const titles: Record<PageView, string> = {
      home: 'THETOURNAX – Free Fire Esports Tournament Platform',
      all: 'All 36 Free Fire Tournaments – THETOURNAX',
      custom: 'Custom Tournaments (1v1, 2v2, 4v4 · Headshot & Head+Body) – THETOURNAX',
      br: 'Battle Royale (BR) Tournaments & Scoring – THETOURNAX',
      big: 'Big Tournament – 16 Teams Championship – THETOURNAX',
      rules: 'Rules & Regulations – THETOURNAX',
      support: 'Report Player & Ban Appeals – THETOURNAX',
      admin: 'Admin Panel – THETOURNAX',
      details: `${selectedTournament.name} – THETOURNAX`,
      about: 'About Us & Tournament Rules – THETOURNAX',
      contact: 'Contact & WhatsApp Support – THETOURNAX',
    };
    document.title = titles[currentView];
  }, [currentView, selectedTournament]);

  const triggerViewTransition = (nextView: PageView) => {
    setIsTransitioning(true);
    setCurrentView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => setIsTransitioning(false), 160);
  };

  const handleNavigate = (view: PageView) => {
    if (view === 'custom') {
      setCustomFormatTab('All');
      setCustomModeTab('All');
      setCustomFeeTab('All');
    }
    triggerViewTransition(view);
  };

  const handleViewDetails = (tournament: Tournament) => {
    setSelectedTournamentId(tournament.id);
    triggerViewTransition('details');
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#090909] dark:bg-[#090909] dark:text-white transition-colors duration-150">
      <Navbar
        currentView={currentView}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      <main
        className={`flex-1 transition-opacity duration-150 ${
          isTransitioning ? 'opacity-80' : 'opacity-100'
        }`}
      >
        {currentView === 'home' && (
          <>
            <Hero onExploreTournaments={() => handleNavigate('all')} />

            {/* 3 Core Tournament Categories */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                    Three Competition Pillars
                  </p>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight">
                    Featured Tournament Categories
                  </h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl">
                    Choose between 30 Custom Room combinations, 20-Seat Battle Royale lobbies, or our 16-Team Knockout Championship.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigate('all')}
                  className="min-h-[42px] px-5 py-2.5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#090909] bg-zinc-100 border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#141418] dark:border-white/15 dark:hover:border-[#FF7518] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  <span>Browse All 36 Tournaments</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TOURNAMENT_CATEGORIES.map((category) => (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    onExploreCategory={(view) => handleNavigate(view)}
                  />
                ))}
              </div>
            </section>

            {/* Section 1: Custom Tournament Preview */}
            <section className="bg-zinc-50 dark:bg-[#111115] border-y border-zinc-200 dark:border-red-900/35 py-16 sm:py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                      <Swords className="w-4 h-4" aria-hidden="true" />
                      <span>30 Custom Room Combinations</span>
                    </div>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight">
                      Custom Tournament
                    </h2>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
                      Three match formats (1 vs 1, 2 vs 2, 4 vs 4) × five entry options (₹50 to ₹1,000) × two separate modes (Headshot Only &amp; Head + Body).
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleNavigate('custom')}
                    className="min-h-[42px] px-5 py-2.5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] transition-all cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-auto"
                  >
                    <span>View All 30 Custom Tiers</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Quick Format & Mode Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-xl p-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {CUSTOM_FORMAT_TABS.map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setCustomFormatTab(fmt)}
                        className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          customFormatTab === fmt
                            ? 'bg-[#B91C1C] text-white'
                            : 'text-zinc-600 hover:text-[#B91C1C] dark:text-zinc-400 dark:hover:text-[#FF7518]'
                        }`}
                      >
                        {fmt === 'All' ? 'All Formats' : fmt}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {CUSTOM_MODE_TABS.map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setCustomModeTab(mode)}
                        className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          customModeTab === mode
                            ? 'bg-[#EA580C] text-white'
                            : 'bg-zinc-100 text-zinc-600 border border-zinc-200 hover:text-[#090909] dark:bg-[#141418] dark:text-zinc-400 dark:border-white/10 dark:hover:text-white'
                        }`}
                      >
                        {mode === 'All' ? 'Both Modes' : mode}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {homeCustomPreview.map((tournament) => (
                    <TournamentCard
                      key={tournament.id}
                      tournament={tournament}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Section 2: Battle Royale (BR) Tournament + Scoring System */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                    <Flame className="w-4 h-4" aria-hidden="true" />
                    <span>20 Seats Per Lobby · Top 4 Prize Tiers</span>
                  </div>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight">
                    Battle Royale (BR) Tournament
                  </h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl">
                    Three 20-seat Battle Royale entry tiers (₹50, ₹100, ₹500) featuring Top 4 prize payouts and Kill + Booyah scoring.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigate('br')}
                  className="min-h-[42px] px-5 py-2.5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#090909] bg-zinc-100 border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#141418] dark:border-white/15 dark:hover:border-[#FF7518] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  <span>BR Details &amp; Leaderboard</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {BR_TOURNAMENTS.map((tournament) => (
                  <TournamentCard
                    key={tournament.id}
                    tournament={tournament}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>

              <BRScoringLeaderboard />
            </section>

            {/* Section 3: Big Tournament – 16 Teams Championship */}
            <section className="bg-zinc-100/70 dark:bg-[#111115] border-t border-zinc-200 dark:border-red-900/35 py-16 sm:py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                      <Crown className="w-4 h-4" aria-hidden="true" />
                      <span>Flagship Championship · 16 Teams Single-Elimination</span>
                    </div>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight">
                      Big Tournament – 16 Teams
                    </h2>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl">
                      Three championship tiers (₹100, ₹500, ₹1,000) with Top 5 prize tiers and a complete 16-team knockout bracket.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleNavigate('big')}
                    className="min-h-[42px] px-5 py-2.5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] transition-all cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    <span>Open Championship Hub</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {BIG_TOURNAMENTS.map((tournament) => (
                    <TournamentCard
                      key={tournament.id}
                      tournament={tournament}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>

                <KnockoutBracket />
              </div>
            </section>

            {/* Champions Spotlight, Player/Team Jersey Profiles & Arena Gallery */}
            <ArenaGallerySection />

            <AboutSection onExploreTournaments={() => handleNavigate('all')} />

            {/* Promotional Entry CTA & Follow Us Social Media Section */}
            <FollowUsSection />

            <ContactSection />
          </>
        )}

        {/* ALL TOURNAMENTS PAGE */}
        {currentView === 'all' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                THETOURNAX Complete Tournament Catalog
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#090909] dark:text-white tracking-tight">
                All Tournaments ({TOURNAMENTS.length})
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
                Search and filter across all 30 Custom Tournament combinations, 3 Battle Royale tiers, and 3 Big Tournament – 16 Teams championships.
              </p>
            </div>

            <Filters
              filters={filters}
              totalCount={TOURNAMENTS.length}
              filteredCount={filteredAllTournaments.length}
              onChange={setFilters}
              onReset={handleResetFilters}
            />

            {filteredAllTournaments.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAllTournaments.map((tournament) => (
                  <TournamentCard
                    key={tournament.id}
                    tournament={tournament}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-12 text-center space-y-4">
                <SearchX className="w-10 h-10 text-[#B91C1C] dark:text-[#FF7518] mx-auto" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                  No Matching Tournaments Found
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
                  Try adjusting your category, format, game mode, or entry fee filter to view available tiers.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="min-h-[42px] px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </section>
        )}

        {/* CUSTOM TOURNAMENT PAGE */}
        {currentView === 'custom' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                3 Formats × 5 Entry Options × 2 Game Modes = 30 Tournaments
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#090909] dark:text-white tracking-tight">
                Custom Tournament
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Separate tournament cards for Headshot Only and Head + Body across 1 vs 1, 2 vs 2, and 4 vs 4 match formats.
              </p>
            </div>

            <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/35 rounded-xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {CUSTOM_FORMAT_TABS.map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setCustomFormatTab(fmt)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        customFormatTab === fmt
                          ? 'bg-[#B91C1C] text-white'
                          : 'bg-white text-zinc-600 border border-zinc-300 hover:text-[#B91C1C] dark:bg-[#090909] dark:text-zinc-400 dark:border-white/10 dark:hover:text-[#FF7518]'
                      }`}
                    >
                      {fmt === 'All' ? 'All Formats (1v1 / 2v2 / 4v4)' : fmt}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {CUSTOM_MODE_TABS.map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setCustomModeTab(mode)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        customModeTab === mode
                          ? 'bg-[#EA580C] text-white'
                          : 'bg-white text-zinc-600 border border-zinc-300 hover:text-[#090909] dark:bg-[#090909] dark:text-zinc-400 dark:border-white/10 dark:hover:text-white'
                      }`}
                    >
                      {mode === 'All' ? 'Both Modes' : mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-200 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-1.5">
                  {CUSTOM_FEE_TABS.map((fee) => (
                    <button
                      key={fee}
                      type="button"
                      onClick={() => setCustomFeeTab(fee)}
                      className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        customFeeTab === fee
                          ? 'bg-[#B91C1C] text-white'
                          : 'bg-white text-zinc-600 border border-zinc-300 hover:text-[#B91C1C] dark:bg-[#090909] dark:text-zinc-400 dark:border-white/10 dark:hover:text-[#FF7518]'
                      }`}
                    >
                      {fee === 'All' ? 'All Entry Fees' : fee}
                    </button>
                  ))}
                </div>

                <div className="text-xs text-zinc-600 dark:text-zinc-400 tabular-nums">
                  Showing{' '}
                  <span className="text-[#090909] dark:text-white font-semibold">
                    {filteredCustomTournaments.length}
                  </span>{' '}
                  of{' '}
                  <span className="text-[#090909] dark:text-white font-semibold">
                    {CUSTOM_TOURNAMENTS.length}
                  </span>{' '}
                  custom options
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCustomTournaments.map((tournament) => (
                <TournamentCard
                  key={tournament.id}
                  tournament={tournament}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          </section>
        )}

        {/* BR TOURNAMENT PAGE */}
        {currentView === 'br' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                20 Seats Per Tournament · Top 4 Prize Distribution
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#090909] dark:text-white tracking-tight">
                Battle Royale (BR) Tournament
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Three 20-seat Battle Royale entry tiers (₹50, ₹100, ₹500) with transparent Kill + Booyah scoring rules and leaderboard breakdown.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BR_TOURNAMENTS.map((tournament) => (
                <TournamentCard
                  key={tournament.id}
                  tournament={tournament}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>

            <BRScoringLeaderboard />
          </section>
        )}

        {/* BIG TOURNAMENT – 16 TEAMS PAGE */}
        {currentView === 'big' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                <Crown className="w-4 h-4" aria-hidden="true" />
                <span>Premier Championship Series · 16 Teams Knockout</span>
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#090909] dark:text-white tracking-tight">
                Big Tournament – 16 Teams
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Compete across Round of 16, Quarter Finals, Semi Finals, and the Grand Final with Top 5 prize tiers across ₹100, ₹500, and ₹1,000 entry options.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BIG_TOURNAMENTS.map((tournament) => (
                <TournamentCard
                  key={tournament.id}
                  tournament={tournament}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>

            <KnockoutBracket />
          </section>
        )}

        {currentView === 'rules' && (
          <RulesPage onNavigate={handleNavigate} />
        )}

        {currentView === 'support' && (
          <ReportAndAppealsPage onNavigate={handleNavigate} />
        )}

        {currentView === 'admin' && (
          <AdminPanelPage
            adminToken={adminToken}
            onSetAdminToken={setAdminToken}
          />
        )}

        {currentView === 'details' && (
          <TournamentDetails
            tournament={selectedTournament}
            relatedTournaments={relatedTournaments}
            onBack={() => handleNavigate('all')}
            onSelectTournament={handleViewDetails}
            onOpenRules={() => handleNavigate('rules')}
            onOpenSupport={() => handleNavigate('support')}
          />
        )}

        {currentView === 'about' && (
          <div>
            <AboutSection
              isStandalone
              onExploreTournaments={() => handleNavigate('all')}
            />
            <FollowUsSection />
            <ContactSection />
          </div>
        )}

        {currentView === 'contact' && (
          <div>
            <ContactSection isStandalone />
            <FollowUsSection />
          </div>
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenLegal={setLegalDoc} />

      {/* Sticky Mobile WhatsApp Button */}
      <div className="md:hidden fixed bottom-3 right-3 z-30">
        <a
          href={buildSupportWhatsAppUrl('Mobile Tournament Enquiry')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Support"
          className="h-10 px-3.5 inline-flex items-center gap-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7518]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
