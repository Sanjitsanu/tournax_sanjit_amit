import { useState } from 'react';
import { Crown, Info } from 'lucide-react';

interface BracketMatch {
  id: string;
  label: string;
  teamA: string;
  teamB: string;
  statusNote: string;
}

const ROUND_OF_16: BracketMatch[] = [
  { id: 'r16-1', label: 'Match 1', teamA: 'Team Slot 01', teamB: 'Team Slot 02', statusNote: 'Round of 16' },
  { id: 'r16-2', label: 'Match 2', teamA: 'Team Slot 03', teamB: 'Team Slot 04', statusNote: 'Round of 16' },
  { id: 'r16-3', label: 'Match 3', teamA: 'Team Slot 05', teamB: 'Team Slot 06', statusNote: 'Round of 16' },
  { id: 'r16-4', label: 'Match 4', teamA: 'Team Slot 07', teamB: 'Team Slot 08', statusNote: 'Round of 16' },
  { id: 'r16-5', label: 'Match 5', teamA: 'Team Slot 09', teamB: 'Team Slot 10', statusNote: 'Round of 16' },
  { id: 'r16-6', label: 'Match 6', teamA: 'Team Slot 11', teamB: 'Team Slot 12', statusNote: 'Round of 16' },
  { id: 'r16-7', label: 'Match 7', teamA: 'Team Slot 13', teamB: 'Team Slot 14', statusNote: 'Round of 16' },
  { id: 'r16-8', label: 'Match 8', teamA: 'Team Slot 15', teamB: 'Team Slot 16', statusNote: 'Round of 16' },
];

const QUARTER_FINALS: BracketMatch[] = [
  { id: 'qf-1', label: 'QF 1', teamA: 'Winner Match 1 (TBD)', teamB: 'Winner Match 2 (TBD)', statusNote: 'Quarter Final' },
  { id: 'qf-2', label: 'QF 2', teamA: 'Winner Match 3 (TBD)', teamB: 'Winner Match 4 (TBD)', statusNote: 'Quarter Final' },
  { id: 'qf-3', label: 'QF 3', teamA: 'Winner Match 5 (TBD)', teamB: 'Winner Match 6 (TBD)', statusNote: 'Quarter Final' },
  { id: 'qf-4', label: 'QF 4', teamA: 'Winner Match 7 (TBD)', teamB: 'Winner Match 8 (TBD)', statusNote: 'Quarter Final' },
];

const SEMI_FINALS: BracketMatch[] = [
  { id: 'sf-1', label: 'SF 1', teamA: 'Winner QF 1 (TBD)', teamB: 'Winner QF 2 (TBD)', statusNote: 'Semi Final' },
  { id: 'sf-2', label: 'SF 2', teamA: 'Winner QF 3 (TBD)', teamB: 'Winner QF 4 (TBD)', statusNote: 'Semi Final' },
];

const GRAND_FINAL: BracketMatch[] = [
  { id: 'fin-1', label: 'Grand Final', teamA: 'Winner SF 1 (TBD)', teamB: 'Winner SF 2 (TBD)', statusNote: 'Championship Match' },
];

type BracketStageKey = 'r16' | 'qf' | 'sf' | 'final';

const STAGE_TABS: { key: BracketStageKey; title: string; subtitle: string; matches: BracketMatch[] }[] = [
  { key: 'r16', title: 'Round of 16', subtitle: '16 Teams · 8 Matches', matches: ROUND_OF_16 },
  { key: 'qf', title: 'Quarter Finals', subtitle: '8 Teams · 4 Matches', matches: QUARTER_FINALS },
  { key: 'sf', title: 'Semi Finals', subtitle: '4 Teams · 2 Matches', matches: SEMI_FINALS },
  { key: 'final', title: 'Final', subtitle: '2 Teams · 1 Match', matches: GRAND_FINAL },
];

function MatchBox({ match, highlight = false }: { match: BracketMatch; highlight?: boolean }) {
  return (
    <div
      className={`rounded-lg border p-3 space-y-2 ${
        highlight
          ? 'bg-red-50/70 border-[#B91C1C]/45 dark:bg-[#211317] dark:border-[#FF7518]/45'
          : 'bg-white border-zinc-200 dark:bg-[#090909] dark:border-white/10'
      }`}
    >
      <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
        <span className="font-semibold text-[#B91C1C] dark:text-[#FF7518]">{match.label}</span>
        <span>{match.statusNote}</span>
      </div>
      <div className="space-y-1.5 text-xs">
        <div className="px-2.5 py-1.5 rounded bg-zinc-50 border border-zinc-200 text-zinc-800 dark:bg-[#141418] dark:border-white/10 dark:text-zinc-200 truncate">
          {match.teamA}
        </div>
        <div className="px-2.5 py-1.5 rounded bg-zinc-50 border border-zinc-200 text-zinc-800 dark:bg-[#141418] dark:border-white/10 dark:text-zinc-200 truncate">
          {match.teamB}
        </div>
      </div>
    </div>
  );
}

export function KnockoutBracket() {
  const [mobileStage, setMobileStage] = useState<BracketStageKey>('r16');
  const activeStage = STAGE_TABS.find((s) => s.key === mobileStage) ?? STAGE_TABS[0];

  return (
    <section
      aria-label="16-Team Knockout Tournament Bracket"
      className="bg-zinc-50 dark:bg-[#141418] border border-zinc-300 dark:border-red-900/40 rounded-xl p-6 sm:p-8 space-y-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
            <Crown className="w-4 h-4" aria-hidden="true" />
            <span>THETOURNAX Championship Structure</span>
          </div>
          <h3 className="font-display text-3xl font-bold text-[#090909] dark:text-white tracking-tight">
            16-Team Knockout Bracket Progression
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Round of 16 (16 Teams, 8 Matches) → Quarter Finals (8 Teams, 4 Matches) → Semi Finals (4 Teams, 2 Matches) → Final (2 Teams, 1 Match).
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs shrink-0">
          {STAGE_TABS.map((stage) => (
            <div
              key={stage.key}
              className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg px-3 py-2"
            >
              <div className="font-semibold text-[#090909] dark:text-white">{stage.title}</div>
              <div className="text-zinc-600 dark:text-zinc-400 font-mono tabular-nums">
                {stage.subtitle}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile / Tablet Stage Tabs */}
      <div className="lg:hidden space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STAGE_TABS.map((stage) => {
            const active = mobileStage === stage.key;
            return (
              <button
                key={stage.key}
                type="button"
                onClick={() => setMobileStage(stage.key)}
                className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#B91C1C] text-white'
                    : 'bg-white text-zinc-600 border border-zinc-300 dark:bg-[#090909] dark:text-zinc-400 dark:border-white/10'
                }`}
              >
                {stage.title}
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {activeStage.subtitle}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeStage.matches.map((match) => (
              <MatchBox
                key={match.id}
                match={match}
                highlight={activeStage.key === 'final'}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop 4-Stage Bracket Progression */}
      <div className="hidden lg:grid lg:grid-cols-4 gap-5 items-center">
        <div className="space-y-3">
          <div className="pb-2 border-b border-zinc-200 dark:border-white/10">
            <div className="font-display text-lg font-bold text-[#090909] dark:text-white">
              Round of 16
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">16 Teams · 8 Matches</div>
          </div>
          <div className="space-y-2.5">
            {ROUND_OF_16.map((match) => (
              <MatchBox key={match.id} match={match} />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="pb-2 border-b border-zinc-200 dark:border-white/10">
            <div className="font-display text-lg font-bold text-[#090909] dark:text-white">
              Quarter Finals
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">8 Teams · 4 Matches</div>
          </div>
          <div className="space-y-8 py-6">
            {QUARTER_FINALS.map((match) => (
              <MatchBox key={match.id} match={match} />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="pb-2 border-b border-zinc-200 dark:border-white/10">
            <div className="font-display text-lg font-bold text-[#090909] dark:text-white">
              Semi Finals
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">4 Teams · 2 Matches</div>
          </div>
          <div className="space-y-24 py-16">
            {SEMI_FINALS.map((match) => (
              <MatchBox key={match.id} match={match} />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="pb-2 border-b border-zinc-200 dark:border-white/10">
            <div className="font-display text-lg font-bold text-[#090909] dark:text-white">
              Final
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">2 Teams · 1 Match</div>
          </div>
          {GRAND_FINAL.map((match) => (
            <MatchBox key={match.id} match={match} highlight />
          ))}

          <div className="bg-white dark:bg-[#090909] border border-[#B91C1C]/40 dark:border-[#FF7518]/45 rounded-lg p-4 text-center space-y-1.5">
            <Crown className="w-6 h-6 text-[#B91C1C] dark:text-[#FF7518] mx-auto" aria-hidden="true" />
            <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              Championship Slot
            </div>
            <div className="text-sm font-bold text-[#090909] dark:text-white">
              THETOURNAX Champion
            </div>
          </div>
        </div>
      </div>

      <p className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400">
        <Info className="w-4 h-4 text-[#B91C1C] dark:text-[#FF7518] shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          Team slots populate once squads confirm entry via WhatsApp. Winners advance automatically through each knockout stage.
        </span>
      </p>
    </section>
  );
}
