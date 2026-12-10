import { useState } from 'react';
import { Award, Crown, Eye, Flame, Gamepad2, Trophy, Users } from 'lucide-react';
import { Tournament } from '../types/tournament';
import { WhatsAppButton } from './WhatsAppButton';

interface TournamentCardProps {
  tournament: Tournament;
  onViewDetails: (tournament: Tournament) => void;
}

export function TournamentCard({ tournament, onViewDetails }: TournamentCardProps) {
  const [imgError, setImgError] = useState(false);

  const isCustom = tournament.category === 'Custom Tournament';
  const isBR = tournament.category === 'Battle Royale (BR) Tournament';
  const isBig = tournament.category === 'Big Tournament – 16 Teams';
  const isHeadshot = tournament.gameMode === 'Headshot Only';

  const cardClasses = isBig
    ? 'bg-zinc-50 border-[#B91C1C]/40 hover:border-[#B91C1C] dark:bg-[#191418] dark:border-[#FF7518]/35 dark:hover:border-[#FF7518]'
    : isBR
    ? 'bg-zinc-50/70 border-zinc-200 hover:border-[#B91C1C] dark:bg-[#15151A] dark:border-red-900/35 dark:hover:border-[#FF7518]/75'
    : 'bg-white border-zinc-200 hover:border-[#B91C1C] dark:bg-[#141418] dark:border-white/10 dark:hover:border-[#FF7518]/75';

  return (
    <article
      className={`group border rounded-xl overflow-hidden flex flex-col transition-all duration-150 ${cardClasses}`}
    >
      {/* 16:9 Real THETOURNAX Esports Photography */}
      <button
        type="button"
        onClick={() => onViewDetails(tournament)}
        aria-label={`View details for ${tournament.name}`}
        className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900 block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7518]"
      >
        {!imgError ? (
          <img
            src={tournament.bannerImage}
            alt={`${tournament.name} esports match featuring THETOURNAX players`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#090909] via-[#2A0808] to-[#090909] text-center">
            <Trophy className="w-8 h-8 text-[#FF7518] mb-2" aria-hidden="true" />
            <span className="font-display text-lg font-bold text-white">{tournament.name}</span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
        />
      </button>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {/* Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-zinc-600 dark:text-zinc-400">
              <span className="text-[#090909] dark:text-white font-semibold">
                {isCustom
                  ? tournament.matchFormat
                  : isBR
                  ? 'Battle Royale · 20 Seats'
                  : 'Big Tournament · 16 Teams'}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  isHeadshot
                    ? 'text-[#B91C1C] dark:text-[#FF7518] font-semibold'
                    : 'text-zinc-700 dark:text-zinc-300 font-medium'
                }
              >
                {tournament.gameMode}
              </span>
            </div>

            {isBig && (
              <span className="inline-flex items-center gap-1 text-[#B91C1C] dark:text-[#FF7518] font-semibold">
                <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Championship</span>
              </span>
            )}
            {isBR && (
              <span className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400 font-mono tabular-nums">
                <Users className="w-3.5 h-3.5 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
                <span>20 Seats</span>
              </span>
            )}
          </div>

          {/* Tournament Name */}
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#090909] dark:text-white leading-snug">
            <button
              type="button"
              onClick={() => onViewDetails(tournament)}
              className="text-left hover:text-[#B91C1C] dark:hover:text-[#FF7518] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              {tournament.name}
            </button>
          </h3>

          {/* Entry Fee & Prize Pool Row */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-200 dark:border-white/10">
            <div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Entry Fee</div>
              <div className="font-display text-2xl font-bold text-[#090909] dark:text-white tabular-nums">
                {tournament.entryFee}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Prize Pool</div>
              <div className="font-display text-2xl font-bold text-[#B91C1C] dark:text-[#FF7518] tabular-nums">
                {tournament.prizePool}
              </div>
            </div>
          </div>

          {/* Category-Specific Details */}
          {isCustom && (
            <dl className="pt-2 border-t border-zinc-200 dark:border-white/10 space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
                  <Gamepad2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Match Format</span>
                </dt>
                <dd className="font-semibold text-[#090909] dark:text-white">
                  {tournament.matchFormat}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
                  <Flame className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Game Mode</span>
                </dt>
                <dd
                  className={
                    isHeadshot
                      ? 'font-semibold text-[#B91C1C] dark:text-[#FF7518]'
                      : 'font-semibold text-[#090909] dark:text-white'
                  }
                >
                  {tournament.gameMode}
                </dd>
              </div>
            </dl>
          )}

          {isBR && (
            <div className="pt-2 border-t border-zinc-200 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-zinc-600 dark:text-zinc-400">
                <span>Top 4 Prize Breakdown</span>
                <span>1 Pt/Kill · 5 Pts Booyah</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center">
                {tournament.prizeDistribution.map((tier) => (
                  <div
                    key={tier.rank}
                    className="bg-zinc-100 border border-zinc-200 dark:bg-[#090909]/80 dark:border-white/10 rounded-md py-1.5 px-1"
                  >
                    <div className="text-[10px] text-zinc-600 dark:text-zinc-400">
                      {tier.rank.replace(' Prize', '')}
                    </div>
                    <div className="text-xs font-mono font-semibold text-[#090909] dark:text-white tabular-nums">
                      {tier.amount}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isBig && (
            <div className="pt-2 border-t border-zinc-200 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-zinc-600 dark:text-zinc-400">
                <span className="flex items-center gap-1 text-[#B91C1C] dark:text-[#FF7518] font-semibold">
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Top 5 Championship Prizes</span>
                </span>
                <span>Knockout</span>
              </div>
              <div className="grid grid-cols-5 gap-1 text-center">
                {tournament.prizeDistribution.map((tier) => (
                  <div
                    key={tier.rank}
                    className="bg-zinc-100 border border-zinc-300 dark:bg-[#090909]/85 dark:border-red-900/35 rounded-md py-1.5 px-1"
                  >
                    <div className="text-[10px] text-zinc-600 dark:text-zinc-400">
                      {tier.rank.replace(' Prize', '')}
                    </div>
                    <div className="text-xs font-mono font-semibold text-[#090909] dark:text-white tabular-nums">
                      {tier.amount}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Actions: View Details & WhatsApp Enquiry */}
        <div className="pt-3 border-t border-zinc-200 dark:border-white/10 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(tournament)}
            className="min-h-[40px] px-3 py-2 inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold text-[#090909] bg-zinc-100 border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#1B1B22] dark:border-white/15 dark:hover:border-[#FF7518] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7518]"
          >
            <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>View Details</span>
          </button>

          <WhatsAppButton
            tournament={tournament}
            variant="compact"
            label="WhatsApp Enquiry"
            className="w-full"
          />
        </div>
      </div>
    </article>
  );
}
