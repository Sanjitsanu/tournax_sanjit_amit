import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  CheckCircle2,
  FileWarning,
  Gamepad2,
  RefreshCcw,
  ShieldAlert,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import { Tournament } from '../types/tournament';
import {
  OFFICIAL_TOURNAMENT_RULES,
  PRE_PAYMENT_POLICIES,
  RULES_VERSION,
} from '../data/rules';
import { buildTournamentWhatsAppMessage } from '../utils/whatsapp';
import { WhatsAppButton } from './WhatsAppButton';
import { TournamentCard } from './TournamentCard';
import { BRScoringLeaderboard } from './BRScoringLeaderboard';
import { KnockoutBracket } from './KnockoutBracket';
import { TournamentRegistrationPanel } from './TournamentRegistrationPanel';

interface TournamentDetailsProps {
  tournament: Tournament;
  relatedTournaments: Tournament[];
  onBack: () => void;
  onSelectTournament: (tournament: Tournament) => void;
  onOpenRules: () => void;
  onOpenSupport: () => void;
}

export function TournamentDetails({
  tournament,
  relatedTournaments,
  onBack,
  onSelectTournament,
  onOpenRules,
  onOpenSupport,
}: TournamentDetailsProps) {
  const [imgError, setImgError] = useState(false);

  const isHeadshot = tournament.gameMode === 'Headshot Only';
  const isBR = tournament.category === 'Battle Royale (BR) Tournament';
  const isBig = tournament.category === 'Big Tournament – 16 Teams';
  const previewMessage = buildTournamentWhatsAppMessage(tournament);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Breadcrumb & Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-4 py-2 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#090909] bg-zinc-100 border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#141418] dark:border-white/15 dark:hover:border-[#FF7518] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Tournaments</span>
        </button>

        <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <span>{tournament.category}</span>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[#090909] dark:text-white font-semibold">{tournament.name}</span>
        </div>
      </div>

      {/* Main Details Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-8">
          {/* Tournament Banner */}
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-zinc-200 dark:border-red-900/40 bg-zinc-900">
            {!imgError ? (
              <img
                src={tournament.bannerImage}
                alt={`${tournament.name} THETOURNAX esports match`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#090909] via-[#2A0808] to-[#090909] text-center">
                <Trophy className="w-12 h-12 text-[#FF7518] mb-3" aria-hidden="true" />
                <p className="font-display text-2xl font-bold text-white">{tournament.name}</p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
            />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 space-y-2">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold">
                <span className="text-white">{tournament.category}</span>
                <span className="text-white/40" aria-hidden="true">·</span>
                <span className="text-white/90">{tournament.matchFormat}</span>
                <span className="text-white/40" aria-hidden="true">·</span>
                <span className={isHeadshot ? 'text-[#FF7518] font-bold' : 'text-white/90'}>
                  {tournament.gameMode}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight text-balance">
                {tournament.name}
              </h1>
            </div>
          </div>

          {/* Overview */}
          <section className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
              Tournament Overview
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {tournament.fullDescription}
            </p>
          </section>

          {/* Tournament Registration, Team Lock & Room Credentials */}
          <TournamentRegistrationPanel
            tournament={tournament}
            onOpenRules={onOpenRules}
            onOpenSupport={onOpenSupport}
          />

          {/* Prize Distribution Section */}
          <section className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                  Prize Distribution
                </h2>
              </div>
              <span className="text-sm font-mono font-bold text-[#B91C1C] dark:text-[#FF7518] tabular-nums">
                Total: {tournament.prizePool}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {tournament.prizeDistribution.map((tier) => (
                <div
                  key={tier.rank}
                  className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg p-4 flex items-center justify-between"
                >
                  <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {tier.rank}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#090909] dark:text-white tabular-nums">
                    {tier.amount}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Scoring Rules */}
          {tournament.scoringRules && (
            <section className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white border-b border-zinc-200 dark:border-white/10 pb-4">
                Scoring Rules
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {tournament.scoringRules.map((rule) => (
                  <div
                    key={rule.label}
                    className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg p-4 space-y-1.5"
                  >
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">{rule.label}</div>
                    <div className="font-display text-xl font-bold text-[#B91C1C] dark:text-[#FF7518]">
                      {rule.points}
                    </div>
                    <p className="text-xs text-zinc-700 dark:text-zinc-300">{rule.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tournament Rules */}
          <section className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-4">
              <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                Tournament Rules ({tournament.gameMode})
              </h2>
              <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {tournament.matchFormat}
              </span>
            </div>

            <ul className="space-y-3">
              {tournament.rules.map((rule, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#B91C1C] dark:text-[#FF7518] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Important Instructions */}
          <section className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-white/10 pb-4">
              <AlertCircle
                className="w-5 h-5 text-[#B91C1C] dark:text-[#FF7518] shrink-0"
                aria-hidden="true"
              />
              <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                Enquiry &amp; Verification Instructions
              </h2>
            </div>

            <ol className="space-y-3 list-decimal list-inside text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {tournament.instructions.map((instruction, idx) => (
                <li key={idx} className="pl-1">
                  {instruction}
                </li>
              ))}
            </ol>
          </section>

          {/* Cancellation & Refund Policies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-white/10 pb-3">
                <FileWarning
                  className="w-5 h-5 text-[#B91C1C] dark:text-[#FF7518] shrink-0"
                  aria-hidden="true"
                />
                <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                  Cancellation Policy
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {tournament.cancellationPolicy.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-white/10 pb-3">
                <RefreshCcw
                  className="w-5 h-5 text-[#B91C1C] dark:text-[#FF7518] shrink-0"
                  aria-hidden="true"
                />
                <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                  Settlement &amp; Refund Policy
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {tournament.refundPolicy.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Official THETOURNAX Rules & Regulations (Rules 1-15) */}
          <section className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/35 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-white/10 pb-4">
              <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                Official Rules &amp; Regulations (1–15)
              </h2>
              <span className="text-xs font-mono font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                Rules {RULES_VERSION}
              </span>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {OFFICIAL_TOURNAMENT_RULES.map((rule) => (
                <li
                  key={rule.number}
                  className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg p-3.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                >
                  <span className="font-mono font-bold text-[#B91C1C] dark:text-[#FF7518] mr-1.5 tabular-nums">
                    {String(rule.number).padStart(2, '0')}.
                  </span>
                  <span className="font-semibold text-[#090909] dark:text-white">
                    {rule.title}:
                  </span>{' '}
                  {rule.description}
                </li>
              ))}
            </ol>
          </section>

          {/* Refund, Cancellation & Disconnection Policies (Before Payment) */}
          <section className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-4">
            <div className="border-b border-zinc-200 dark:border-white/10 pb-3">
              <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                Disclosed Before Entry Confirmation
              </p>
              <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white mt-0.5">
                Refund, Cancellation &amp; Disconnection Policies
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PRE_PAYMENT_POLICIES.map((policy) => (
                <div
                  key={policy.title}
                  className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg p-4 space-y-2"
                >
                  <h3 className="font-display text-lg font-bold text-[#090909] dark:text-white">
                    {policy.title}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {policy.points.map((pt) => (
                      <li key={pt}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white dark:bg-[#141418] border border-zinc-200 dark:border-red-900/40 rounded-xl p-6 space-y-6">
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#B91C1C] dark:text-[#FF7518]">
                THETOURNAX Specifications
              </div>
              <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                Match Summary
              </h2>
            </div>

            <dl className="space-y-3.5 text-sm border-t border-zinc-200 dark:border-white/10 pt-4">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-zinc-600 dark:text-zinc-400 shrink-0">Category</dt>
                <dd className="text-right font-semibold text-[#090909] dark:text-white">
                  {tournament.category}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                  <Gamepad2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Match Format</span>
                </dt>
                <dd className="font-semibold text-[#090909] dark:text-white">
                  {tournament.matchFormat}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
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

              {tournament.seatCount && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                    <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Total Seats</span>
                  </dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#090909] dark:text-white">
                    {tournament.seatCount} Seats
                  </dd>
                </div>
              )}

              {tournament.teamCount && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                    <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Total Teams</span>
                  </dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#090909] dark:text-white">
                    {tournament.teamCount} Teams
                  </dd>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-zinc-200 dark:border-white/10">
                <dt className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Entry Fee</span>
                </dt>
                <dd className="font-display text-2xl font-bold text-[#090909] dark:text-white tabular-nums">
                  {tournament.entryFee}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                  <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Prize Pool</span>
                </dt>
                <dd className="font-display text-2xl font-bold text-[#B91C1C] dark:text-[#FF7518] tabular-nums">
                  {tournament.prizePool}
                </dd>
              </div>
            </dl>

            {/* Registration Jump + WhatsApp Enquiry Button */}
            <div className="pt-3 border-t border-zinc-200 dark:border-white/10 space-y-3">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('tournament-registration')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] transition-all cursor-pointer"
              >
                Register Team / Room Access
              </button>
              <WhatsAppButton
                tournament={tournament}
                variant="secondary"
                label="WhatsApp Join Enquiry"
                className="w-full"
              />
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Online registration enforces Rules {RULES_VERSION}, Level 40+, Age 16+, Team Lock, and private Room ID access.
              </p>
            </div>
          </div>

          {/* Pre-filled Message Preview */}
          <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-3">
            <h3 className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              WhatsApp Message Preview
            </h3>
            <pre className="whitespace-pre-wrap font-mono text-xs text-zinc-800 dark:text-zinc-300 bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg p-3.5 leading-relaxed">
              {previewMessage}
            </pre>
          </div>
        </aside>
      </div>

      {isBR && <BRScoringLeaderboard />}
      {isBig && <KnockoutBracket />}

      {relatedTournaments.length > 0 && (
        <section className="pt-8 border-t border-zinc-200 dark:border-white/10 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-bold text-[#090909] dark:text-white">
              More in {tournament.category}
            </h2>
            <button
              type="button"
              onClick={onBack}
              className="text-sm font-semibold text-[#B91C1C] dark:text-[#FF7518] hover:underline cursor-pointer"
            >
              View All Tournaments
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedTournaments.map((item) => (
              <TournamentCard
                key={item.id}
                tournament={item}
                onViewDetails={onSelectTournament}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
