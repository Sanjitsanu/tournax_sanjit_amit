import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Flag,
  Gavel,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { TOURNAMENTS } from '../data/tournaments';
import {
  BanAppeal,
  PageView,
  PlayerReport,
  PlayerStatusLookup,
  RegistrationRecord,
  ReportViolationType,
} from '../types/tournament';

interface ReportAndAppealsPageProps {
  onNavigate: (view: PageView) => void;
}

const VIOLATION_TYPES: ReportViolationType[] = [
  'Hacks / Cheats / Scripts',
  'Fake Account / Impersonation',
  'Team Change After Registration',
  'Abusive Language / Harassment',
  'Late Arrival / Match Avoidance',
  'Other Rule Violation',
];

export function ReportAndAppealsPage({ onNavigate }: ReportAndAppealsPageProps) {
  const [activeTab, setActiveTab] = useState<'report' | 'appeal' | 'status'>('report');

  // Report Player state
  const [reporterName, setReporterName] = useState('');
  const [reporterGameUid, setReporterGameUid] = useState('');
  const [reportedPlayerName, setReportedPlayerName] = useState('');
  const [reportedGameUid, setReportedGameUid] = useState('');
  const [reportTournament, setReportTournament] = useState(TOURNAMENTS[0]?.name ?? 'General Match');
  const [violationType, setViolationType] = useState<ReportViolationType>(VIOLATION_TYPES[0]);
  const [reportDescription, setReportDescription] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [submittedReport, setSubmittedReport] = useState<PlayerReport | null>(null);

  // Ban Appeal state
  const [appealGameUid, setAppealGameUid] = useState('');
  const [appealPlayerName, setAppealPlayerName] = useState('');
  const [appealTournament, setAppealTournament] = useState('General Platform Ban');
  const [appealReason, setAppealReason] = useState('');
  const [appealEvidenceNote, setAppealEvidenceNote] = useState('');
  const [appealLoading, setAppealLoading] = useState(false);
  const [appealError, setAppealError] = useState<string | null>(null);
  const [submittedAppeal, setSubmittedAppeal] = useState<BanAppeal | null>(null);

  // Player Status Lookup state
  const [statusUid, setStatusUid] = useState('');
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusResult, setStatusResult] = useState<PlayerStatusLookup | null>(null);

  // Registration Code Lookup state
  const [lookupRegCode, setLookupRegCode] = useState('');
  const [lookupRegUid, setLookupRegUid] = useState('');
  const [regLookupLoading, setRegLookupLoading] = useState(false);
  const [regLookupError, setRegLookupError] = useState<string | null>(null);
  const [regLookupResult, setRegLookupResult] = useState<RegistrationRecord | null>(null);

  const handleReportSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setReportError(null);
    setReportLoading(true);
    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reporterName,
          reporterGameUid,
          reportedPlayerName,
          reportedGameUid,
          tournamentName: reportTournament,
          violationType,
          description: reportDescription,
          evidenceUrl,
        }),
      });
      const data = (await res.json()) as { report?: PlayerReport; error?: string };
      if (!res.ok || !data.report) {
        setReportError(data.error || 'Unable to submit player report.');
        return;
      }
      setSubmittedReport(data.report);
      setReporterName('');
      setReporterGameUid('');
      setReportedPlayerName('');
      setReportedGameUid('');
      setReportDescription('');
      setEvidenceUrl('');
    } catch {
      setReportError('Network error submitting player report.');
    } finally {
      setReportLoading(false);
    }
  };

  const handleAppealSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAppealError(null);
    setAppealLoading(true);
    try {
      const res = await fetch('/api/appeals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gameUid: appealGameUid,
          playerName: appealPlayerName,
          tournamentName: appealTournament,
          appealReason,
          evidenceNote: appealEvidenceNote,
        }),
      });
      const data = (await res.json()) as { appeal?: BanAppeal; error?: string };
      if (!res.ok || !data.appeal) {
        setAppealError(data.error || 'Unable to submit ban appeal.');
        return;
      }
      setSubmittedAppeal(data.appeal);
      setAppealGameUid('');
      setAppealPlayerName('');
      setAppealReason('');
      setAppealEvidenceNote('');
    } catch {
      setAppealError('Network error submitting ban appeal.');
    } finally {
      setAppealLoading(false);
    }
  };

  const handleStatusLookup = async (e: FormEvent) => {
    e.preventDefault();
    setStatusError(null);
    setStatusResult(null);
    setStatusLoading(true);
    try {
      const cleanId = encodeURIComponent(statusUid.trim());
      const res = await fetch(`/api/player-status/${cleanId}`);
      const data = (await res.json()) as PlayerStatusLookup & { error?: string };
      if (!res.ok) {
        setStatusError(data.error || 'Could not look up Game UID.');
        return;
      }
      setStatusResult(data);
    } catch {
      setStatusError('Network error checking Game UID status.');
    } finally {
      setStatusLoading(false);
    }
  };

  const handleRegLookup = async (e: FormEvent) => {
    e.preventDefault();
    setRegLookupError(null);
    setRegLookupResult(null);
    setRegLookupLoading(true);
    try {
      const res = await fetch('/api/registrations/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationCode: lookupRegCode.trim().toUpperCase(),
          gameUid: lookupRegUid.trim(),
        }),
      });
      const data = (await res.json()) as { registration?: RegistrationRecord; error?: string };
      if (!res.ok || !data.registration) {
        setRegLookupError(data.error || 'No matching registration found.');
        return;
      }
      setRegLookupResult(data.registration);
    } catch {
      setRegLookupError('Network error verifying registration.');
    } finally {
      setRegLookupLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-[#090909] transition-colors">
      {/* Page Hero */}
      <section className="border-b border-zinc-200 dark:border-red-900/35 bg-zinc-50 dark:bg-[#111115] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                Rule 4, Rule 14 &amp; Rule 15 · Fair Play Enforcement Desk
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#090909] dark:text-white tracking-tight">
                Report Player &amp; Ban Appeals
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Report suspected hacks, scripts, fake accounts, or harassment with evidence, submit a formal ban appeal for admin review, or check any Game UID&apos;s fair-play standing.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('rules')}
              className="min-h-[42px] px-4 py-2 rounded-lg text-xs font-semibold text-[#090909] bg-white border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#090909] dark:border-white/15 dark:hover:border-[#FF7518] cursor-pointer whitespace-nowrap self-start"
            >
              View 15 Official Rules
            </button>
          </div>

          {/* Section Switcher */}
          <div className="flex flex-wrap items-center gap-2 pt-3">
            <button
              type="button"
              onClick={() => setActiveTab('report')}
              className={`min-h-[42px] px-4 py-2 inline-flex items-center gap-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'report'
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-white text-zinc-700 border border-zinc-300 hover:border-[#B91C1C] dark:bg-[#090909] dark:text-zinc-300 dark:border-white/15'
              }`}
            >
              <Flag className="w-4 h-4" aria-hidden="true" />
              <span>Report Player</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('appeal')}
              className={`min-h-[42px] px-4 py-2 inline-flex items-center gap-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'appeal'
                  ? 'bg-[#EA580C] text-white'
                  : 'bg-white text-zinc-700 border border-zinc-300 hover:border-[#EA580C] dark:bg-[#090909] dark:text-zinc-300 dark:border-white/15'
              }`}
            >
              <Gavel className="w-4 h-4" aria-hidden="true" />
              <span>Ban Appeal</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('status')}
              className={`min-h-[42px] px-4 py-2 inline-flex items-center gap-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'status'
                  ? 'bg-[#090909] text-white dark:bg-white dark:text-[#090909]'
                  : 'bg-white text-zinc-700 border border-zinc-300 hover:border-[#B91C1C] dark:bg-[#090909] dark:text-zinc-300 dark:border-white/15'
              }`}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Check Ban / Registration Status</span>
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* TAB 1: REPORT PLAYER */}
        {activeTab === 'report' && (
          <div className="max-w-3xl space-y-6">
            {submittedReport && (
              <div className="bg-emerald-50 dark:bg-[#102017] border border-emerald-300 dark:border-emerald-800/60 rounded-xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Report Submitted ({submittedReport.id})</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                  Report against <strong className="text-[#090909] dark:text-white">{submittedReport.reportedPlayerName}</strong> (UID <span className="font-mono">{submittedReport.reportedGameUid}</span>) is queued for THETOURNAX admin suspicious-activity review.
                </p>
              </div>
            )}

            <form
              onSubmit={handleReportSubmit}
              className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/35 rounded-xl p-6 space-y-5"
            >
              <div className="space-y-1 border-b border-zinc-200 dark:border-white/10 pb-4">
                <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                  Submit Player Violation Report
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Confirmed hack usage or cheating verified by the admin desk results in a permanent website ban.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="rpt-reporter-name" className="block text-xs font-semibold text-[#090909] dark:text-white">
                    Your IGN *
                  </label>
                  <input
                    id="rpt-reporter-name"
                    type="text"
                    required
                    maxLength={60}
                    value={reporterName}
                    onChange={(e) => setReporterName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="rpt-reporter-uid" className="block text-xs font-semibold text-[#090909] dark:text-white">
                    Your Free Fire UID *
                  </label>
                  <input
                    id="rpt-reporter-uid"
                    type="text"
                    required
                    minLength={5}
                    maxLength={24}
                    value={reporterGameUid}
                    onChange={(e) => setReporterGameUid(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm font-mono text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="rpt-target-name" className="block text-xs font-semibold text-[#090909] dark:text-white">
                    Reported Player IGN *
                  </label>
                  <input
                    id="rpt-target-name"
                    type="text"
                    required
                    maxLength={60}
                    value={reportedPlayerName}
                    onChange={(e) => setReportedPlayerName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="rpt-target-uid" className="block text-xs font-semibold text-[#090909] dark:text-white">
                    Reported Player UID *
                  </label>
                  <input
                    id="rpt-target-uid"
                    type="text"
                    required
                    minLength={5}
                    maxLength={24}
                    value={reportedGameUid}
                    onChange={(e) => setReportedGameUid(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm font-mono text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="rpt-tournament" className="block text-xs font-semibold text-[#090909] dark:text-white">
                    Tournament *
                  </label>
                  <select
                    id="rpt-tournament"
                    value={reportTournament}
                    onChange={(e) => setReportTournament(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  >
                    <option value="General Match">General Match / Platform</option>
                    {TOURNAMENTS.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="rpt-violation" className="block text-xs font-semibold text-[#090909] dark:text-white">
                    Violation Category *
                  </label>
                  <select
                    id="rpt-violation"
                    value={violationType}
                    onChange={(e) => setViolationType(e.target.value as ReportViolationType)}
                    className="w-full h-11 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  >
                    {VIOLATION_TYPES.map((vt) => (
                      <option key={vt} value={vt}>
                        {vt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rpt-evidence" className="block text-xs font-semibold text-[#090909] dark:text-white">
                  Screenshot / Recording Evidence URL (Optional)
                </label>
                <input
                  id="rpt-evidence"
                  type="url"
                  maxLength={300}
                  value={evidenceUrl}
                  onChange={(e) => setEvidenceUrl(e.target.value)}
                  placeholder="https://drive.google.com/... or video proof link"
                  className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rpt-desc" className="block text-xs font-semibold text-[#090909] dark:text-white">
                  Detailed Description (min 10 characters) *
                </label>
                <textarea
                  id="rpt-desc"
                  required
                  minLength={10}
                  maxLength={800}
                  rows={4}
                  value={reportDescription}
                  onChange={(e) => setReportDescription(e.target.value)}
                  placeholder="Describe the round number, timestamp, and exact rule violation observed..."
                  className="w-full p-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                />
              </div>

              {reportError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 bg-red-50 dark:bg-[#231012] border border-red-300 dark:border-red-900/60 rounded-lg p-3.5 text-xs text-red-800 dark:text-red-300"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{reportError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={reportLoading}
                className="min-h-[44px] px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] disabled:opacity-50 cursor-pointer"
              >
                {reportLoading ? 'Submitting Report...' : 'Submit Player Report'}
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: BAN APPEAL */}
        {activeTab === 'appeal' && (
          <div className="max-w-3xl space-y-6">
            {submittedAppeal && (
              <div className="bg-emerald-50 dark:bg-[#102017] border border-emerald-300 dark:border-emerald-800/60 rounded-xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Ban Appeal Logged ({submittedAppeal.id})</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                  Your appeal for Game UID <span className="font-mono font-semibold text-[#090909] dark:text-white">{submittedAppeal.gameUid}</span> has been queued for admin review. Track your decision anytime under Check Ban / Registration Status.
                </p>
              </div>
            )}

            <form
              onSubmit={handleAppealSubmit}
              className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/35 rounded-xl p-6 space-y-5"
            >
              <div className="space-y-1 border-b border-zinc-200 dark:border-white/10 pb-4">
                <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                  Submit a Website Ban Appeal
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Banned players may submit an appeal with screen recordings or device verification context for admin reconsideration.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="apl-uid" className="block text-xs font-semibold text-[#090909] dark:text-white">
                    Banned Free Fire Game UID *
                  </label>
                  <input
                    id="apl-uid"
                    type="text"
                    required
                    minLength={5}
                    maxLength={24}
                    value={appealGameUid}
                    onChange={(e) => setAppealGameUid(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm font-mono text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="apl-name" className="block text-xs font-semibold text-[#090909] dark:text-white">
                    Player IGN *
                  </label>
                  <input
                    id="apl-name"
                    type="text"
                    required
                    maxLength={60}
                    value={appealPlayerName}
                    onChange={(e) => setAppealPlayerName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="apl-tournament" className="block text-xs font-semibold text-[#090909] dark:text-white">
                  Related Tournament or Ban Context
                </label>
                <input
                  id="apl-tournament"
                  type="text"
                  maxLength={140}
                  value={appealTournament}
                  onChange={(e) => setAppealTournament(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="apl-reason" className="block text-xs font-semibold text-[#090909] dark:text-white">
                  Appeal Explanation (min 15 characters) *
                </label>
                <textarea
                  id="apl-reason"
                  required
                  minLength={15}
                  maxLength={800}
                  rows={4}
                  value={appealReason}
                  onChange={(e) => setAppealReason(e.target.value)}
                  placeholder="Explain clearly why the permanent ban or disqualification should be reviewed..."
                  className="w-full p-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="apl-evidence" className="block text-xs font-semibold text-[#090909] dark:text-white">
                  Recording Link or Verification Note (Optional)
                </label>
                <input
                  id="apl-evidence"
                  type="text"
                  maxLength={400}
                  value={appealEvidenceNote}
                  onChange={(e) => setAppealEvidenceNote(e.target.value)}
                  placeholder="Handcam video link, match POV URL, or UID clarification"
                  className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                />
              </div>

              {appealError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 bg-red-50 dark:bg-[#231012] border border-red-300 dark:border-red-900/60 rounded-lg p-3.5 text-xs text-red-800 dark:text-red-300"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{appealError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={appealLoading}
                className="min-h-[44px] px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] disabled:opacity-50 cursor-pointer"
              >
                {appealLoading ? 'Submitting Appeal...' : 'Submit Ban Appeal'}
              </button>
            </form>
          </div>
        )}

        {/* TAB 3: PLAYER & REGISTRATION STATUS CHECK */}
        {activeTab === 'status' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Game UID Fair-Play & Appeal Check */}
            <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                  Game UID Fair-Play &amp; Appeal Lookup
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Check whether a Free Fire Game UID has an active permanent ban, open violation reports, or an updated appeal decision.
                </p>
              </div>

              <form onSubmit={handleStatusLookup} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  required
                  minLength={5}
                  maxLength={24}
                  value={statusUid}
                  onChange={(e) => setStatusUid(e.target.value)}
                  placeholder="Enter Free Fire Game UID"
                  className="flex-1 h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm font-mono text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                />
                <button
                  type="submit"
                  disabled={statusLoading}
                  className="h-11 px-5 rounded-lg text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  {statusLoading ? 'Checking...' : 'Check UID'}
                </button>
              </form>

              {statusError && (
                <p className="text-xs text-[#B91C1C] dark:text-[#FF7518]">{statusError}</p>
              )}

              {statusResult && (
                <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg p-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 pb-2.5">
                    <span className="font-mono font-bold text-sm text-[#090909] dark:text-white">
                      UID {statusResult.gameUid}
                    </span>
                    {statusResult.banned ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                        <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                        <span>Permanently Banned</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                        <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                        <span>Good Standing</span>
                      </span>
                    )}
                  </div>

                  {statusResult.banned && statusResult.banReason && (
                    <p className="text-zinc-700 dark:text-zinc-300">
                      <strong className="text-[#090909] dark:text-white">Ban Reason:</strong>{' '}
                      {statusResult.banReason}
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-3 tabular-nums">
                    <div className="bg-zinc-50 dark:bg-[#141418] rounded-md p-2.5">
                      <div className="text-zinc-500 dark:text-zinc-400">Open Reports</div>
                      <div className="font-bold text-base text-[#090909] dark:text-white">
                        {statusResult.openReportsCount}
                      </div>
                    </div>
                    <div className="bg-zinc-50 dark:bg-[#141418] rounded-md p-2.5">
                      <div className="text-zinc-500 dark:text-zinc-400">Disqualifications</div>
                      <div className="font-bold text-base text-[#090909] dark:text-white">
                        {statusResult.disqualifiedCount}
                      </div>
                    </div>
                  </div>

                  {statusResult.latestAppeal && (
                    <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-md p-3 space-y-1">
                      <div className="font-semibold text-[#090909] dark:text-white">
                        Latest Appeal ({statusResult.latestAppeal.id}):{' '}
                        <span className="uppercase">{statusResult.latestAppeal.status}</span>
                      </div>
                      {statusResult.latestAppeal.adminDecisionNote && (
                        <p className="text-zinc-600 dark:text-zinc-400">
                          {statusResult.latestAppeal.adminDecisionNote}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Registration & Team Lock Lookup */}
            <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                  Verify Registration &amp; Team Lock
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Look up your locked squad roster, rules acceptance timestamp, and admin result verification status.
                </p>
              </div>

              <form onSubmit={handleRegLookup} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={lookupRegCode}
                  onChange={(e) => setLookupRegCode(e.target.value)}
                  placeholder="Code (TTX-...)"
                  className="h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-xs font-mono uppercase text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                />
                <input
                  type="text"
                  required
                  value={lookupRegUid}
                  onChange={(e) => setLookupRegUid(e.target.value)}
                  placeholder="Game UID"
                  className="h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-xs font-mono text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                />
                <button
                  type="submit"
                  disabled={regLookupLoading}
                  className="h-11 px-4 rounded-lg text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  {regLookupLoading ? 'Searching...' : 'Find Entry'}
                </button>
              </form>

              {regLookupError && (
                <p className="text-xs text-[#B91C1C] dark:text-[#FF7518]">{regLookupError}</p>
              )}

              {regLookupResult && (
                <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg p-4 space-y-2 text-xs">
                  <div className="font-display text-lg font-bold text-[#090909] dark:text-white">
                    {regLookupResult.tournamentName}
                  </div>
                  <div className="text-zinc-600 dark:text-zinc-400">
                    Team: <strong className="text-[#090909] dark:text-white">{regLookupResult.teamName}</strong> · Status:{' '}
                    <strong className="text-[#B91C1C] dark:text-[#FF7518] uppercase">
                      {regLookupResult.verificationStatus.replace('_', ' ')}
                    </strong>
                  </div>
                  <div className="text-zinc-600 dark:text-zinc-400 font-mono">
                    Rules {regLookupResult.rulesVersion} accepted on{' '}
                    {new Date(regLookupResult.rulesAcceptedAt).toLocaleString()}
                  </div>
                  <div className="text-zinc-700 dark:text-zinc-300">
                    Locked Roster: {regLookupResult.rosterMembers.join(' · ')}
                  </div>
                  {regLookupResult.adminNote && (
                    <div className="bg-zinc-50 dark:bg-[#141418] rounded p-2.5 text-zinc-700 dark:text-zinc-300">
                      Admin Note: {regLookupResult.adminNote}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
