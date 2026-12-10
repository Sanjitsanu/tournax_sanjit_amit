import { useState } from 'react';
import { Award, Camera, Shield, Trophy, Users } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';

interface ShowcaseItem {
  title: string;
  categoryLabel: string;
  caption: string;
  image: string;
  alt: string;
}

const GALLERY_ITEMS: ShowcaseItem[] = [
  {
    title: 'Solo Precision Arena',
    categoryLabel: 'Player Profile · 1 vs 1',
    caption: 'Focused 1v1 Headshot Only competitor in THETOURNAX official black-and-red jersey.',
    image: '/src/assets/images/thetournax_solo_duelist_1796293453285.jpg',
    alt: 'Solo mobile esports player wearing THETOURNAX jersey in a tournament booth',
  },
  {
    title: 'Duo Synergy Desk',
    categoryLabel: 'Team Profile · 2 vs 2',
    caption: 'Coordinated duo teammates communicating live through custom clash rounds.',
    image: '/src/assets/images/thetournax_duo_ff_tv_1796294536005.jpg',
    alt: 'Two competitive mobile gamers wearing THETOURNAX jerseys at an esports desk',
  },
  {
    title: '20-Seat Battle Royale Hall',
    categoryLabel: 'BR Lobby · Main Stage',
    caption: 'Packed 20-seat Battle Royale hall with THETOURNAX squads competing under arena lights.',
    image: '/src/assets/images/thetournax_br_arena_1796293453159.jpg',
    alt: 'Esports arena hall with rows of competitors wearing THETOURNAX jerseys',
  },
  {
    title: 'Squad Bootcamp Preparation',
    categoryLabel: 'Tactical Briefing · 4 vs 4',
    caption: 'Pre-match strategy review with THETOURNAX squad rosters preparing for knockouts.',
    image: '/src/assets/images/thetournax_gallery_bootcamp_1796293455441.jpg',
    alt: 'Esports team in THETOURNAX jerseys reviewing tactics at a bootcamp table',
  },
];

export function ArenaGallerySection() {
  const [winnerError, setWinnerError] = useState(false);

  return (
    <section
      aria-label="THETOURNAX Champions Spotlight and Tournament Gallery"
      className="bg-white dark:bg-[#090909] py-16 sm:py-20 border-t border-zinc-200 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Winner Announcement / Champions Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/40 rounded-xl overflow-hidden">
          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] bg-zinc-900">
            {!winnerError ? (
              <img
                src="/src/assets/images/thetournax_champions_trophy_1796293455061.jpg"
                alt="Winning THETOURNAX esports squad holding the championship trophy"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setWinnerError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#090909] via-[#2A0808] to-[#090909] text-center">
                <Trophy className="w-12 h-12 text-[#FF7518] mb-3" aria-hidden="true" />
                <p className="font-display text-2xl font-bold text-white">THETOURNAX CHAMPIONS</p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="font-semibold">Championship Finals · Winner Stage</span>
              <span className="font-mono text-[#FF7518]">THETOURNAX Official</span>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Winner Spotlight &amp; Champions Arena</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight text-balance">
              Compete Under the THETOURNAX Banner
            </h2>

            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Every verified solo player and 4-player squad competes on an equal stage—whether climbing 20-seat Battle Royale lobbies or surviving the 16-Team Knockout bracket.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-200 dark:border-white/10">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  <Users className="w-3.5 h-3.5 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
                  <span>Squad Format</span>
                </div>
                <div className="font-display text-xl font-bold text-[#090909] dark:text-white">
                  16-Team Knockout
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  <Shield className="w-3.5 h-3.5 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
                  <span>Top Prize Pool</span>
                </div>
                <div className="font-display text-xl font-bold text-[#B91C1C] dark:text-[#FF7518] tabular-nums">
                  Up to ₹12,000
                </div>
              </div>
            </div>

            <div className="pt-1">
              <WhatsAppButton
                variant="primary"
                label="Join Tournament"
                supportTopic="16-Team Championship & Arena Entry"
              />
            </div>
          </div>
        </div>

        {/* Player, Team & Tournament Gallery */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Player Profiles · Team Rosters · Arena Gallery</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight">
                Inside the THETOURNAX Arena
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
              Real tournament moments across Solo, Duo, Battle Royale, and Bootcamp stages featuring official THETOURNAX team jerseys.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY_ITEMS.map((item) => (
              <GalleryCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GalleryCard({ item }: { item: ShowcaseItem }) {
  const [err, setErr] = useState(false);

  return (
    <article className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl overflow-hidden flex flex-col">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
        {!err ? (
          <img
            src={item.image}
            alt={item.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setErr(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#090909] to-[#2A0808]">
            <Trophy className="w-7 h-7 text-[#FF7518]" aria-hidden="true" />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
        />
      </div>
      <div className="p-4 space-y-1.5 flex-1">
        <p className="text-[11px] font-semibold text-[#B91C1C] dark:text-[#FF7518]">
          {item.categoryLabel}
        </p>
        <h3 className="font-display text-xl font-bold text-[#090909] dark:text-white leading-snug">
          {item.title}
        </h3>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {item.caption}
        </p>
      </div>
    </article>
  );
}
