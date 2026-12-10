import { useState } from 'react';
import { Award, Crosshair, Info, Trophy } from 'lucide-react';

interface LeaderboardTemplateRow {
  rank: number;
  playerName: string;
  kills: number;
  booyahCount: number;
}

const LEADERBOARD_TEMPLATE_ROWS: LeaderboardTemplateRow[] = [
  { rank: 1, playerName: 'THETOURNAX Slot 01', kills: 7, booyahCount: 1 },
  { rank: 2, playerName: 'THETOURNAX Slot 02', kills: 6, booyahCount: 0 },
  { rank: 3, playerName: 'THETOURNAX Slot 03', kills: 4, booyahCount: 0 },
  { rank: 4, playerName: 'THETOURNAX Slot 04', kills: 3, booyahCount: 0 },
  { rank: 5, playerName: 'THETOURNAX Slot 05', kills: 2, booyahCount: 0 },
];

export function BRScoringLeaderboard() {
  const [calcKills, setCalcKills] = useState(5);
  const [calcBooyah, setCalcBooyah] = useState(true);
  const [bannerError, setBannerError] = useState(false);

  const calcKillPoints = calcKills * 1;
  const calcBooyahPoints = calcBooyah ? 5 : 0;
  const calcTotalPoints = calcKillPoints + calcBooyahPoints;

  return (
    <section
      aria-label="Battle Royale Scoring System and Leaderboard Format"
      className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/35 rounded-xl overflow-hidden"
    >
      {/* Top Leaderboard Visual Banner */}
      <div className="relative h-36 sm:h-44 w-full bg-[#090909] overflow-hidden border-b border-zinc-200 dark:border-red-900/35">
        {!bannerError && (
          <img
            src="/src/assets/images/thetournax_br_arena_1796293453159.jpg"
            alt="Battle Royale tournament competitors wearing THETOURNAX jerseys"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="w-full h-full object-cover object-center opacity-45"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/80 to-[#2A0808]/75"
        />
        <div className="relative h-full p-6 sm:p-8 flex flex-col justify-end">
          <p className="text-xs font-semibold text-[#FF7518]">
            THETOURNAX Battle Royale Scoring Rules
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            BR Point System &amp; Leaderboard Format
          </h3>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        {/* Scoring Rules Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-zinc-200 dark:border-white/10 pb-6">
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
            Every 20-seat Battle Royale tournament uses kill and Booyah scoring: Total Points = Kill Points + Booyah Points.
          </p>

          {/* Exact Scoring Rule Cards */}
          <div className="grid grid-cols-2 gap-4 shrink-0">
            <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-red-900/35 rounded-xl px-5 py-4">
              <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <Crosshair className="w-3.5 h-3.5 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
                <span>Per Kill</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#090909] dark:text-white mt-1 tabular-nums">
                1 Point
              </div>
            </div>

            <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-red-900/35 rounded-xl px-5 py-4">
              <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <Trophy className="w-3.5 h-3.5 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
                <span>Booyah</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#B91C1C] dark:text-[#FF7518] mt-1 tabular-nums">
                5 Points
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboard Table + Interactive Score Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Leaderboard Table */}
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-[#090909] dark:text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
                <span>Standings Scoring Breakdown</span>
              </h4>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                Official Kill + Booyah Matrix
              </span>
            </div>

            <div className="overflow-x-auto bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/10 text-xs text-zinc-600 dark:text-zinc-400">
                    <th className="py-3.5 px-4 font-semibold">Final Rank</th>
                    <th className="py-3.5 px-4 font-semibold">Player Name</th>
                    <th className="py-3.5 px-4 font-semibold text-right">Kills</th>
                    <th className="py-3.5 px-4 font-semibold text-right">Booyah Points</th>
                    <th className="py-3.5 px-4 font-semibold text-right">Total Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-white/10">
                  {LEADERBOARD_TEMPLATE_ROWS.map((row) => {
                    const killPoints = row.kills * 1;
                    const booyahPoints = row.booyahCount * 5;
                    const totalPoints = killPoints + booyahPoints;

                    return (
                      <tr
                        key={row.rank}
                        className="hover:bg-zinc-50 dark:hover:bg-[#191920] transition-colors"
                      >
                        <td className="py-3 px-4 font-mono tabular-nums font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                          #{row.rank}
                        </td>
                        <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">
                          {row.playerName}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums text-right text-zinc-700 dark:text-zinc-300">
                          {row.kills}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums text-right text-[#090909] dark:text-white font-medium">
                          {booyahPoints}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums text-right font-bold text-[#090909] dark:text-white">
                          {totalPoints}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Formula Checker */}
          <div className="lg:col-span-4 bg-white dark:bg-[#090909] border border-zinc-200 dark:border-red-900/35 rounded-xl p-5 space-y-4">
            <div className="space-y-1">
              <h4 className="font-display text-xl font-bold text-[#090909] dark:text-white">
                Score Calculator
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                Total Points = Kill Points + Booyah Points
              </p>
            </div>

            <div className="space-y-3 pt-2 border-t border-zinc-200 dark:border-white/10">
              <div>
                <label
                  htmlFor="br-calc-kills"
                  className="flex items-center justify-between text-xs text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  <span>Eliminations (1 pt each)</span>
                  <span className="font-mono tabular-nums font-semibold text-[#090909] dark:text-white">
                    {calcKills} Kills
                  </span>
                </label>
                <input
                  id="br-calc-kills"
                  type="range"
                  min={0}
                  max={19}
                  value={calcKills}
                  onChange={(e) => setCalcKills(Number(e.target.value))}
                  className="w-full accent-[#B91C1C] dark:accent-[#FF7518] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-zinc-700 dark:text-zinc-300">
                  Achieved Booyah (+5 pts)
                </span>
                <button
                  type="button"
                  onClick={() => setCalcBooyah((prev) => !prev)}
                  aria-pressed={calcBooyah}
                  className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    calcBooyah
                      ? 'bg-[#B91C1C] text-white'
                      : 'bg-zinc-100 text-zinc-600 border border-zinc-300 dark:bg-[#141418] dark:text-zinc-400 dark:border-white/15'
                  }`}
                >
                  {calcBooyah ? 'Booyah: Yes (+5)' : 'Booyah: No (0)'}
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-200 dark:border-white/10 space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Kill Points</span>
                <span className="font-mono tabular-nums text-[#090909] dark:text-white">
                  {calcKillPoints} pts
                </span>
              </div>
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Booyah Points</span>
                <span className="font-mono tabular-nums text-[#090909] dark:text-white">
                  {calcBooyahPoints} pts
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-zinc-200 dark:border-white/10 text-sm font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                <span>Total Points</span>
                <span className="font-mono tabular-nums">{calcTotalPoints} pts</span>
              </div>
            </div>
          </div>
        </div>

        <p className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          <Info className="w-4 h-4 text-[#B91C1C] dark:text-[#FF7518] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Player slots above illustrate the official THETOURNAX Kill + Booyah scoring calculation. Verified player standings are published after each completed lobby.
          </span>
        </p>
      </div>
    </section>
  );
}
