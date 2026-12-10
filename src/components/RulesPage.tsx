import {
  AlertTriangle,
  ArrowRight,
  Ban,
  CheckCircle2,
  FileCheck2,
  Gavel,
  Lock,
  RefreshCcw,
  ShieldAlert,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import {
  OFFICIAL_TOURNAMENT_RULES,
  PRE_PAYMENT_POLICIES,
  RULES_EFFECTIVE_DATE,
  RULES_VERSION,
} from '../data/rules';
import { PageView } from '../types/tournament';
import { WhatsAppButton } from './WhatsAppButton';

interface RulesPageProps {
  onNavigate: (view: PageView) => void;
}

export function RulesPage({ onNavigate }: RulesPageProps) {
  return (
    <div className="bg-white dark:bg-[#090909] transition-colors">
      {/* Header Section */}
      <section className="border-b border-zinc-200 dark:border-red-900/35 bg-zinc-50 dark:bg-[#111115] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
            <span>THETOURNAX Official Rulebook</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Rules {RULES_VERSION}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Effective {RULES_EFFECTIVE_DATE}</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#090909] dark:text-white tracking-tight text-balance">
            Rules &amp; Regulations
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-3xl leading-relaxed">
            Every player and squad competing on THETOURNAX must read and accept all 15 official rules prior to tournament registration. Fair play, verified accounts, and strict anti-cheat enforcement apply across every Custom, Battle Royale, and 16-Team match.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('all')}
              className="min-h-[42px] px-5 py-2.5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Browse Tournaments</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="min-h-[42px] px-5 py-2.5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#090909] bg-white border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#090909] dark:border-white/15 dark:hover:border-[#FF7518] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Report Player / Ban Appeal</span>
            </button>
          </div>
        </div>
      </section>

      {/* Mandatory Safeguards Summary Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-1.5">
            <ShieldCheck className="w-5 h-5 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
            <div className="font-display text-xl font-bold text-[#090909] dark:text-white">
              Level 40+ &amp; Age 16+
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Verified Free Fire Game ID and age compliance mandatory for every slot.
            </p>
          </div>

          <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-1.5">
            <Lock className="w-5 h-5 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
            <div className="font-display text-xl font-bold text-[#090909] dark:text-white">
              Team Lock &amp; Private Rooms
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              No roster edits after registration; Room ID &amp; password restricted to registered players.
            </p>
          </div>

          <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-1.5">
            <Ban className="w-5 h-5 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
            <div className="font-display text-xl font-bold text-[#090909] dark:text-white">
              Zero Tolerance Anti-Cheat
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Confirmed hack usage after admin review results in a permanent website ban.
            </p>
          </div>

          <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-1.5">
            <Gavel className="w-5 h-5 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
            <div className="font-display text-xl font-bold text-[#090909] dark:text-white">
              Admin Result Verification
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Match results verified by admin with screenshot or recording proof when requested.
            </p>
          </div>
        </div>
      </section>

      {/* All 15 Official Rules */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
            Mandatory Tournament Code of Conduct
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight">
            15 Official Tournament Rules
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {OFFICIAL_TOURNAMENT_RULES.map((rule) => (
            <article
              key={rule.number}
              className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 hover:border-[#B91C1C] dark:hover:border-[#FF7518]/70 rounded-xl p-5 flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-[#B91C1C] dark:text-[#FF7518] tabular-nums">
                    Rule {String(rule.number).padStart(2, '0')}
                  </span>
                  <span className="text-zinc-500 dark:text-zinc-400 font-medium">
                    {rule.category}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#090909] dark:text-white leading-snug">
                  {rule.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {rule.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pre-Payment Refund, Cancellation & Disconnection Policies (Rule 13) */}
      <section className="bg-zinc-50 dark:bg-[#111115] border-y border-zinc-200 dark:border-red-900/35 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
              Rule 13 · Disclosed Before Payment or Entry Confirmation
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight">
              Refund, Cancellation &amp; Disconnection Policies
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PRE_PAYMENT_POLICIES.map((policy, idx) => {
              const Icon = idx === 0 ? RefreshCcw : idx === 1 ? AlertTriangle : WifiOff;
              return (
                <article
                  key={policy.title}
                  className="bg-white dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-4"
                >
                  <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-white/10 pb-3">
                    <div className="w-9 h-9 rounded-lg bg-red-50 border border-red-200 text-[#B91C1C] dark:bg-[#1F1215] dark:border-red-900/45 dark:text-[#FF7518] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                      {policy.title}
                    </h3>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {policy.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#B91C1C] dark:text-[#FF7518] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Report Player & Ban Appeal Enforcement Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/40 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
              <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              <span>Rule 15 · Player Reports, Evidence Review &amp; Ban Appeals</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#090909] dark:text-white">
              Report Suspicious Activity or Submit a Ban Appeal
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Every player report and ban appeal is reviewed by the THETOURNAX admin desk with match screenshots or screen recordings prior to issuing disqualifications or permanent bans. Rule acceptance is logged with version <span className="font-mono font-semibold text-[#090909] dark:text-white">{RULES_VERSION}</span> and timestamp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="min-h-[42px] px-5 py-2.5 inline-flex items-center gap-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] transition-all cursor-pointer whitespace-nowrap"
            >
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              <span>Open Report &amp; Appeal Portal</span>
            </button>

            <WhatsAppButton
              variant="secondary"
              label="WhatsApp Support"
              supportTopic="Player Report or Ban Appeal Submission"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
