import { useState } from 'react';
import { CheckCircle2, Crosshair, Shield, Trophy } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';

interface AboutSectionProps {
  isStandalone?: boolean;
  onExploreTournaments?: () => void;
}

export function AboutSection({ isStandalone = false, onExploreTournaments }: AboutSectionProps) {
  const [imgError, setImgError] = useState(false);
  const HeadingTag = isStandalone ? 'h1' : 'h2';

  return (
    <section
      id="about"
      className="bg-zinc-50 dark:bg-[#141418] border-y border-zinc-200 dark:border-red-900/35 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
              About THETOURNAX
            </p>
            <HeadingTag className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight text-balance">
              Structured Free Fire Competition &amp; Direct WhatsApp Support
            </HeadingTag>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              THETOURNAX is an esports tournament platform dedicated to competitive Free Fire gaming, bringing players and teams together across 30 Custom Tournament tiers (1 vs 1, 2 vs 2, 4 vs 4), 20-seat Battle Royale lobbies with Kill + Booyah scoring, and a 16-Team Knockout Big Tournament.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[240px] rounded-xl overflow-hidden border border-zinc-200 dark:border-red-900/40 bg-zinc-900">
              {!imgError ? (
                <img
                  src="/src/assets/images/thetournax_gallery_bootcamp_1796293455441.jpg"
                  alt="Competitive esports team in THETOURNAX jerseys preparing tactics"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#090909] via-[#2A0808] to-[#090909] text-center">
                  <Trophy className="w-10 h-10 text-[#FF7518] mb-2" aria-hidden="true" />
                  <p className="font-display text-xl font-bold text-white">THETOURNAX ESPORTS</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="font-semibold">THETOURNAX Bootcamp &amp; Fair Play</span>
                <span className="font-mono text-[#FF7518]">Verified Competition</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-2">
            <div className="text-xs font-mono font-semibold text-[#B91C1C] dark:text-[#FF7518]">
              01. Select Tier
            </div>
            <h3 className="font-display text-xl font-bold text-[#090909] dark:text-white">
              Choose Category &amp; Mode
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Pick Custom Tournament (Headshot Only or Head + Body), Battle Royale (20 Seats), or Big Tournament (16 Teams).
            </p>
          </div>

          <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-2">
            <div className="text-xs font-mono font-semibold text-[#B91C1C] dark:text-[#FF7518]">
              02. Review Rules
            </div>
            <h3 className="font-display text-xl font-bold text-[#090909] dark:text-white">
              Check Prize Pool &amp; Scoring
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Inspect entry fee tiers, prize distributions, BR Kill + Booyah scoring rules, or the 16-team knockout bracket.
            </p>
          </div>

          <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-2">
            <div className="text-xs font-mono font-semibold text-[#B91C1C] dark:text-[#FF7518]">
              03. Enquire Directly
            </div>
            <h3 className="font-display text-xl font-bold text-[#090909] dark:text-white">
              Connect on WhatsApp
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Tap WhatsApp Enquiry on any tournament to open a pre-filled message to +91 7970978311—review and send manually.
            </p>
          </div>
        </div>

        {/* Custom Tournament Modes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <article className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="w-11 h-11 rounded-lg bg-red-50 border border-red-200 text-[#B91C1C] dark:bg-[#1F1215] dark:border-red-900/45 dark:text-[#FF7518] flex items-center justify-center">
                <Crosshair className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                Mode A · Custom Rooms
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
              Headshot Only
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Dedicated headshot-only custom cards across 1 vs 1, 2 vs 2, and 4 vs 4 formats. Only verified headshot eliminations count.
            </p>
            <ul className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-white/10 text-sm text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B91C1C] dark:text-[#FF7518] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Separate tournament cards for 1 vs 1, 2 vs 2, and 4 vs 4</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B91C1C] dark:text-[#FF7518] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Explosives and body-spam weapons disabled for pure precision</span>
              </li>
            </ul>
          </article>

          <article className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="w-11 h-11 rounded-lg bg-red-50 border border-red-200 text-[#B91C1C] dark:bg-[#1F1215] dark:border-red-900/45 dark:text-[#FF7518] flex items-center justify-center">
                <Shield className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                Mode B · Custom Rooms
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
              Head + Body
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Full combat mode permitting both headshots and body shots across all 1 vs 1, 2 vs 2, and 4 vs 4 custom tournament tiers.
            </p>
            <ul className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-white/10 text-sm text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B91C1C] dark:text-[#FF7518] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Separate tournament cards for all five entry tiers</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B91C1C] dark:text-[#FF7518] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Standard competitive AR, SMG, Shotgun, and utility rules</span>
              </li>
            </ul>
          </article>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-[#090909] border border-zinc-200 dark:border-red-900/35 rounded-xl p-6">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-[#B91C1C] dark:text-[#FF7518] shrink-0" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold text-[#090909] dark:text-white">
                Direct Organizer Verification on WhatsApp
              </div>
              <div className="text-xs text-zinc-600 dark:text-zinc-400">
                No player account required—all entries and room credentials are coordinated directly via WhatsApp (+91 7970978311).
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onExploreTournaments && (
              <button
                type="button"
                onClick={onExploreTournaments}
                className="min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold text-[#090909] bg-zinc-100 border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#141418] dark:border-white/15 dark:hover:border-[#FF7518] transition-colors cursor-pointer"
              >
                Explore Tournaments
              </button>
            )}
            <WhatsAppButton
              variant="compact"
              label="Join Tournament"
              supportTopic="THETOURNAX Rules & Categories"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
