import { useState } from 'react';
import { ArrowRight, Tv, Trophy } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';

interface HeroProps {
  onExploreTournaments: () => void;
}

const STAGE_TV_FEED_IMAGE =
  '/assets/aistudio/68f90c32641174766f1dcf2d8695722d6006ac5ad99c674e18cd2246312797e5_600_a8bcbaa3.webp';
const HERO_SQUAD_IMAGE = '/src/assets/images/thetournax_hero_squad_1796293452013.jpg';

const PLATFORM_CATALOG_OVERVIEW = [
  {
    value: '30',
    label: 'Custom Tournaments',
    note: '1v1, 2v2, 4v4 · Headshot & Head+Body',
  },
  {
    value: '3',
    label: 'BR Tournaments',
    note: '20 Seats · Kill + Booyah Scoring',
  },
  {
    value: '3',
    label: 'Big Tournaments',
    note: '16-Team Knockout Championship',
  },
  {
    value: 'WhatsApp',
    label: 'Direct Support Desk',
    note: 'Official Entry via +91 7970978311',
  },
];

export function Hero({ onExploreTournaments }: HeroProps) {
  const [tvImgError, setTvImgError] = useState(false);
  const [squadImgError, setSquadImgError] = useState(false);

  return (
    <section className="bg-white dark:bg-[#090909] border-b border-zinc-200 dark:border-red-900/35 transition-colors">
      {/* 2-Column International Esports Hero Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Official Hero Copy & Buttons */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#B91C1C] dark:text-[#FF7518]">
              THETOURNAX Free Fire Esports <span aria-hidden="true">·</span> PLAY. COMPETE. DOMINATE.
            </p>

            <h1 className="font-display font-extrabold tracking-tight text-[#090909] dark:text-white text-balance text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
              WELCOME TO THETOURNAX
            </h1>

            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#B91C1C] dark:text-[#FF7518] tracking-wide">
              Your Ultimate Free Fire Esports Tournament Platform.
            </h2>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-xl">
              Join competitive tournaments, challenge skilled players, compete for rewards, and prove your gaming skills.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreTournaments}
                className="min-h-[46px] px-6 py-3 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] transition-all whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7518] focus-visible:ring-offset-2"
              >
                <span>Explore Tournaments</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <WhatsAppButton
                variant="secondary"
                label="Join Tournament"
                supportTopic="Join Free Fire Tournament on THETOURNAX"
              />
            </div>
          </div>

          {/* Right Column: Main Stage TV (Free Fire Gameplay) + THETOURNAX Squad Below */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-xl overflow-hidden border border-zinc-300 dark:border-red-900/50 bg-[#0B0B0E] flex flex-col">
              {/* Arena Overhead TV Display */}
              <div className="p-2.5 pb-2 bg-gradient-to-b from-[#171115] to-[#0B0B0E] border-b border-red-900/40">
                <div className="flex items-center justify-between text-[11px] text-zinc-300 pb-1.5 px-1">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                    <Tv className="w-3.5 h-3.5 text-[#FF7518]" aria-hidden="true" />
                    <span>THETOURNAX Arena Stage TV</span>
                  </span>
                  <span className="font-mono text-[#FF7518]">Free Fire Battle Royale</span>
                </div>

                <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden border border-red-700/50 bg-black">
                  {!tvImgError ? (
                    <img
                      src={STAGE_TV_FEED_IMAGE}
                      alt="Free Fire Battle Royale gameplay shown on the THETOURNAX arena TV screen"
                      referrerPolicy="no-referrer"
                      onError={() => setTvImgError(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#090909] via-[#2A0808] to-[#090909]">
                      <Trophy className="w-10 h-10 text-[#FF7518] mb-2" aria-hidden="true" />
                      <p className="font-display text-lg font-bold text-white">FREE FIRE STAGE TV</p>
                    </div>
                  )}
                </div>
              </div>

              {/* THETOURNAX Roster Seated at Stage Desk */}
              <div className="relative flex-1 min-h-[180px] sm:min-h-[210px] bg-[#090909] overflow-hidden">
                {!squadImgError ? (
                  <img
                    src={HERO_SQUAD_IMAGE}
                    alt="Four competitive mobile esports players wearing THETOURNAX jerseys competing on stage"
                    referrerPolicy="no-referrer"
                    onError={() => setSquadImgError(true)}
                    className="w-full h-full object-cover object-[50%_78%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#090909] via-[#2A0808] to-[#090909]">
                    <Trophy className="w-10 h-10 text-[#FF7518] mb-2" aria-hidden="true" />
                    <p className="font-display text-xl font-bold text-white">THETOURNAX ROSTER</p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-4 text-xs text-white">
                  <span className="font-semibold">THETOURNAX Official Roster</span>
                  <span className="font-mono text-[#FF7518]">1v1 · 2v2 · 4v4 · BR · 16 Teams</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Overview Strip */}
      <div className="bg-zinc-100 dark:bg-[#111115] border-t border-zinc-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {PLATFORM_CATALOG_OVERVIEW.map((stat) => (
              <div
                key={stat.label}
                className="bg-white dark:bg-[#17171C] border border-zinc-200 dark:border-red-900/30 rounded-xl p-5 flex flex-col justify-between"
              >
                <div className="text-3xl sm:text-4xl font-display font-bold text-[#B91C1C] dark:text-[#FF7518] tabular-nums tracking-tight">
                  {stat.value}
                </div>
                <div className="mt-2">
                  <div className="text-sm font-semibold text-[#090909] dark:text-white">
                    {stat.label}
                  </div>
                  <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                    {stat.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
