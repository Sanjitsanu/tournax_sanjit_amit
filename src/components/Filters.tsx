import { RotateCcw, Search, X } from 'lucide-react';
import {
  EntryFeeOption,
  GameMode,
  MatchFormat,
  TournamentCategory,
  TournamentFilterState,
} from '../types/tournament';

interface FiltersProps {
  filters: TournamentFilterState;
  totalCount: number;
  filteredCount: number;
  hideCategoryFilter?: boolean;
  onChange: (next: TournamentFilterState) => void;
  onReset: () => void;
}

const CATEGORY_OPTIONS: Array<TournamentCategory | 'All'> = [
  'All',
  'Custom Tournament',
  'Battle Royale (BR) Tournament',
  'Big Tournament – 16 Teams',
];

const FORMAT_OPTIONS: Array<MatchFormat | 'All'> = [
  'All',
  '1 vs 1',
  '2 vs 2',
  '4 vs 4',
  '20-Seat BR Lobby',
  '16-Team Knockout',
];

const MODE_OPTIONS: Array<GameMode | 'All'> = [
  'All',
  'Headshot Only',
  'Head + Body',
  'Battle Royale',
  '16-Team Championship',
];

const ENTRY_FEE_OPTIONS: Array<EntryFeeOption | 'All'> = [
  'All',
  '₹50',
  '₹100',
  '₹200',
  '₹500',
  '₹1,000',
];

export function Filters({
  filters,
  totalCount,
  filteredCount,
  hideCategoryFilter = false,
  onChange,
  onReset,
}: FiltersProps) {
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    (!hideCategoryFilter && filters.category !== 'All') ||
    filters.matchFormat !== 'All' ||
    filters.gameMode !== 'All' ||
    filters.entryFee !== 'All';

  return (
    <section
      aria-label="Tournament search and filters"
      className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/35 rounded-xl p-4 sm:p-6 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
        {/* Search */}
        <div className="sm:col-span-2 lg:col-span-4 relative">
          <label htmlFor="tournament-search" className="sr-only">
            Search tournaments
          </label>
          <Search
            className="w-4 h-4 text-zinc-500 dark:text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="tournament-search"
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search by tournament name, mode, or fee..."
            className="w-full min-h-[44px] pl-10 pr-10 py-2.5 bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 rounded-lg text-sm text-[#090909] dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onChange({ ...filters, search: '' })}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded text-zinc-500 hover:text-[#B91C1C] dark:text-zinc-400 dark:hover:text-[#FF7518] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Select */}
        {!hideCategoryFilter && (
          <div className="lg:col-span-2">
            <label htmlFor="filter-category" className="sr-only">
              Tournament Category
            </label>
            <select
              id="filter-category"
              value={filters.category}
              onChange={(e) =>
                onChange({
                  ...filters,
                  category: e.target.value as TournamentCategory | 'All',
                })
              }
              className="w-full min-h-[44px] px-3 py-2.5 bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 rounded-lg text-xs sm:text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518] cursor-pointer"
            >
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-white text-[#090909] dark:bg-[#141418] dark:text-white">
                  {opt === 'All' ? 'All Categories' : opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Match Format Select */}
        <div className={hideCategoryFilter ? 'lg:col-span-3' : 'lg:col-span-2'}>
          <label htmlFor="filter-format" className="sr-only">
            Match Format
          </label>
          <select
            id="filter-format"
            value={filters.matchFormat}
            onChange={(e) =>
              onChange({
                ...filters,
                matchFormat: e.target.value as MatchFormat | 'All',
              })
            }
            className="w-full min-h-[44px] px-3 py-2.5 bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 rounded-lg text-xs sm:text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518] cursor-pointer"
          >
            {FORMAT_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-white text-[#090909] dark:bg-[#141418] dark:text-white">
                {opt === 'All' ? 'All Match Formats' : opt}
              </option>
            ))}
          </select>
        </div>

        {/* Game Mode Select */}
        <div className={hideCategoryFilter ? 'lg:col-span-3' : 'lg:col-span-2'}>
          <label htmlFor="filter-mode" className="sr-only">
            Game Mode
          </label>
          <select
            id="filter-mode"
            value={filters.gameMode}
            onChange={(e) =>
              onChange({
                ...filters,
                gameMode: e.target.value as GameMode | 'All',
              })
            }
            className="w-full min-h-[44px] px-3 py-2.5 bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 rounded-lg text-xs sm:text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518] cursor-pointer"
          >
            {MODE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-white text-[#090909] dark:bg-[#141418] dark:text-white">
                {opt === 'All' ? 'All Game Modes' : opt}
              </option>
            ))}
          </select>
        </div>

        {/* Entry Fee Select */}
        <div className="lg:col-span-2">
          <label htmlFor="filter-fee" className="sr-only">
            Entry Fee
          </label>
          <select
            id="filter-fee"
            value={filters.entryFee}
            onChange={(e) =>
              onChange({
                ...filters,
                entryFee: e.target.value as EntryFeeOption | 'All',
              })
            }
            className="w-full min-h-[44px] px-3 py-2.5 bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 rounded-lg text-xs sm:text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518] cursor-pointer"
          >
            {ENTRY_FEE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-white text-[#090909] dark:bg-[#141418] dark:text-white">
                {opt === 'All' ? 'All Entry Fees' : `Entry: ${opt}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Entry Fee Filter Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-200 dark:border-white/10">
        <div className="flex flex-wrap items-center gap-1.5">
          {ENTRY_FEE_OPTIONS.map((fee) => {
            const active = filters.entryFee === fee;
            return (
              <button
                key={fee}
                type="button"
                onClick={() => onChange({ ...filters, entryFee: fee })}
                className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#B91C1C] text-white'
                    : 'bg-white text-zinc-600 border border-zinc-300 hover:text-[#B91C1C] dark:bg-[#090909] dark:text-zinc-400 dark:border-white/10 dark:hover:text-[#FF7518]'
                }`}
              >
                {fee === 'All' ? 'All Fees' : fee}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-xs text-zinc-600 dark:text-zinc-400">
          <span className="tabular-nums">
            Showing <span className="text-[#090909] dark:text-white font-semibold">{filteredCount}</span> of{' '}
            <span className="text-[#090909] dark:text-white font-semibold">{totalCount}</span> tournaments
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
