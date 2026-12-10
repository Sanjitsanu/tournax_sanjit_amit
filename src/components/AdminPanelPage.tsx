import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Ban,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Flag,
  Gavel,
  KeyRound,
  Lock,
  LogOut,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { TOURNAMENTS } from '../data/tournaments';
import {
  BanAppeal,
  BanRecord,
  PlayerReport,
  RegistrationRecord,
  RoomCredential,
} from '../types/tournament';

interface AdminPanelPageProps {
  adminToken: string | null;
  onSetAdminToken: (token: string | null) => void;
}

interface AdminOverviewResponse {
  registrations: RegistrationRecord[];
  reports: PlayerReport[];
  bans: BanRecord[];
  appeals: BanAppeal[];
  rooms: RoomCredential[];
}

function isSafeHttpUrl(val: string | undefined): boolean {
  if (!val) return false;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function AdminPanelPage({ adminToken, onSetAdminToken }: AdminPanelPageProps) {
  const [authMode, setAuthMode] = useState<'loading' | 'needs_setup' | 'ready'>('loading');
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(false);
  const [actionBanner, setActionBanner] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'reports' | 'registrations' | 'appeals' | 'rooms'>(
    'reports'
  );

  // Permanent Ban Form State
  const [banGameUid, setBanGameUid] = useState('');
  const [banPlayerName, setBanPlayerName] = useState('');
  const [banReason, setBanReason] = useState('');
  const [banEvidenceSummary, setBanEvidenceSummary] = useState('');
  const [banReportId, setBanReportId] = useState('');
  const [banReviewConfirmed, setBanReviewConfirmed] = useState(false);
  const [banSubmitting, setBanSubmitting] = useState(false);

  // Room Publisher State
  const [roomTournamentId, setRoomTournamentId] = useState(TOURNAMENTS[0]?.id ?? '');
  const [roomIdInput, setRoomIdInput] = useState('');
  const [roomPasswordInput, setRoomPasswordInput] = useState('');
  const [roomSaving, setRoomSaving] = useState(false);

  // Per-row admin notes
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const checkAuthStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/auth-status');
      const data = (await res.json()) as { configured?: boolean; mode?: string };
      setAuthMode(data.mode === 'needs_setup' ? 'needs_setup' : 'ready');
    } catch {
      setAuthMode('ready');
    }
  }, []);

  const fetchOverview = useCallback(
    async (token: string) => {
      setLoadingOverview(true);
      setActionError(null);
      try {
        const res = await fetch('/api/admin/overview', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
          onSetAdminToken(null);
          setActionError('Admin session expired. Please sign in again.');
          return;
        }
        const data = (await res.json()) as AdminOverviewResponse & { error?: string };
        if (!res.ok) {
          setActionError(data.error || 'Failed to load admin overview.');
          return;
        }
        setOverview(data);
      } catch {
        setActionError('Network error loading admin data.');
      } finally {
        setLoadingOverview(false);
      }
    },
    [onSetAdminToken]
  );

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  useEffect(() => {
    if (adminToken) {
      fetchOverview(adminToken);
    }
  }, [adminToken, fetchOverview]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const endpoint = authMode === 'needs_setup' ? '/api/admin/claim' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setPasscode('');
      setAuthMode('ready');
      onSetAdminToken(data.token);
    } catch {
      setAuthError('Network error authenticating admin session.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleReportUpdate = async (
    reportId: string,
    status: PlayerReport['status']
  ) => {
    if (!adminToken) return;
    setActionError(null);
    setActionBanner(null);
    try {
      const res = await fetch(`/api/admin/reports/${encodeURIComponent(reportId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          status,
          adminNotes: noteDrafts[reportId] ?? '',
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Could not update report status.');
        return;
      }
      setActionBanner(`Updated report ${reportId} to ${status.replace('_', ' ')}.`);
      fetchOverview(adminToken);
    } catch {
      setActionError('Network error updating report.');
    }
  };

  const handleIssueBan = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setActionError(null);
    setActionBanner(null);
    setBanSubmitting(true);
    try {
      const res = await fetch('/api/admin/bans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          gameUid: banGameUid,
          playerName: banPlayerName,
          reason: banReason,
          evidenceSummary: banEvidenceSummary,
          reportId: banReportId,
          reviewConfirmed: banReviewConfirmed,
        }),
      });
      const data = (await res.json()) as { ban?: BanRecord; error?: string };
      if (!res.ok || !data.ban) {
        setActionError(data.error || 'Could not issue permanent ban.');
        return;
      }
      setActionBanner(
        `Permanent website ban ${data.ban.id} issued for Game UID ${data.ban.gameUid}.`
      );
      setBanGameUid('');
      setBanPlayerName('');
      setBanReason('');
      setBanEvidenceSummary('');
      setBanReportId('');
      setBanReviewConfirmed(false);
      fetchOverview(adminToken);
    } catch {
      setActionError('Network error issuing permanent ban.');
    } finally {
      setBanSubmitting(false);
    }
  };

  const handleVerifyRegistration = async (
    regId: string,
    action: 'verify_result' | 'request_proof' | 'disqualify' | 'reset_pending'
  ) => {
    if (!adminToken) return;
    setActionError(null);
    setActionBanner(null);
    try {
      const res = await fetch(
        `/api/admin/registrations/${encodeURIComponent(regId)}/verify`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({
            action,
            adminNote: noteDrafts[regId] ?? '',
          }),
        }
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Unable to update registration verification.');
        return;
      }
      setActionBanner(`Updated registration action: ${action.replace('_', ' ')}.`);
      fetchOverview(adminToken);
    } catch {
      setActionError('Network error updating registration status.');
    }
  };

  const handleAppealDecision = async (
    appealId: string,
    decision: 'approved' | 'rejected'
  ) => {
    if (!adminToken) return;
    setActionError(null);
    setActionBanner(null);
    try {
      const res = await fetch(`/api/admin/appeals/${encodeURIComponent(appealId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          decision,
          adminDecisionNote: noteDrafts[appealId] ?? '',
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Could not process ban appeal.');
        return;
      }
      setActionBanner(
        decision === 'approved'
          ? `Appeal ${appealId} approved and ban lifted.`
          : `Appeal ${appealId} rejected.`
      );
      fetchOverview(adminToken);
    } catch {
      setActionError('Network error deciding ban appeal.');
    }
  };

  const handlePublishRoom = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setActionError(null);
    setActionBanner(null);
    setRoomSaving(true);
    const selectedTourney = TOURNAMENTS.find((t) => t.id === roomTournamentId);
    try {
      const res = await fetch('/api/admin/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          tournamentId: roomTournamentId,
          tournamentName: selectedTourney?.name ?? roomTournamentId,
          roomId: roomIdInput,
          roomPassword: roomPasswordInput,
        }),
      });
      const data = (await res.json()) as { room?: RoomCredential; error?: string };
      if (!res.ok || !data.room) {
        setActionError(data.error || 'Could not publish room credentials.');
        return;
      }
      setActionBanner(
        `Private Room ID & password published for ${data.room.tournamentName}.`
      );
      setRoomIdInput('');
      setRoomPasswordInput('');
      fetchOverview(adminToken);
    } catch {
      setActionError('Network error saving room credentials.');
    } finally {
      setRoomSaving(false);
    }
  };

  if (!adminToken) {
    return (
      <div className="bg-white dark:bg-[#090909] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/40 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>THETOURNAX Governance Desk</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-[#090909] dark:text-white">
              {authMode === 'needs_setup' ? 'Claim Admin Passcode' : 'Admin Panel Sign In'}
            </h1>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {authMode === 'needs_setup'
                ? 'Set your server-verified admin passcode (8+ characters) to protect player reports, permanent bans, disqualifications, match result verification, and private Room credentials.'
                : 'Sign in with your THETOURNAX admin passcode to manage reports, permanent bans, appeals, result verifications, and private rooms.'}
            </p>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-passcode"
                className="block text-xs font-semibold text-[#090909] dark:text-white"
              >
                {authMode === 'needs_setup' ? 'Create Admin Passcode' : 'Admin Passcode'}
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                minLength={authMode === 'needs_setup' ? 8 : 1}
                maxLength={128}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter server admin passcode"
                className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
              />
            </div>

            {authError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 bg-red-50 dark:bg-[#231012] border border-red-300 dark:border-red-900/60 rounded-lg p-3 text-xs text-red-800 dark:text-red-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting || authMode === 'loading'}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] disabled:opacity-50 cursor-pointer"
            >
              {authSubmitting
                ? 'Verifying...'
                : authMode === 'needs_setup'
                  ? 'Set Admin Passcode & Enter'
                  : 'Sign In to Admin Panel'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#090909] transition-colors">
      {/* Header */}
      <section className="border-b border-zinc-200 dark:border-red-900/35 bg-zinc-50 dark:bg-[#111115] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Authenticated Admin Console</span>
              </div>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight">
                THETOURNAX Admin Panel
              </h1>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => fetchOverview(adminToken)}
                disabled={loadingOverview}
                className="min-h-[40px] px-3.5 py-2 inline-flex items-center gap-2 rounded-lg text-xs font-semibold text-[#090909] bg-white border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#090909] dark:border-white/15 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingOverview ? 'animate-spin' : ''}`} aria-hidden="true" />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={() => onSetAdminToken(null)}
                className="min-h-[40px] px-3.5 py-2 inline-flex items-center gap-2 rounded-lg text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          {overview && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
              <div className="bg-white dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-4">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Locked Registrations</div>
                <div className="font-display text-3xl font-bold text-[#090909] dark:text-white mt-1">
                  {overview.registrations.length}
                </div>
              </div>
              <div className="bg-white dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-4">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Player Reports</div>
                <div className="font-display text-3xl font-bold text-[#B91C1C] dark:text-[#FF7518] mt-1">
                  {overview.reports.length}
                </div>
              </div>
              <div className="bg-white dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-4">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Active Bans</div>
                <div className="font-display text-3xl font-bold text-[#090909] dark:text-white mt-1">
                  {overview.bans.filter((b) => b.active).length}
                </div>
              </div>
              <div className="bg-white dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-4">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Ban Appeals</div>
                <div className="font-display text-3xl font-bold text-[#090909] dark:text-white mt-1">
                  {overview.appeals.length}
                </div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('reports')}
              className={`min-h-[40px] px-4 py-2 inline-flex items-center gap-2 rounded-lg text-xs font-semibold cursor-pointer ${
                activeTab === 'reports'
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-white text-zinc-700 border border-zinc-300 dark:bg-[#090909] dark:text-zinc-300 dark:border-white/15'
              }`}
            >
              <Flag className="w-4 h-4" aria-hidden="true" />
              <span>Reports &amp; Permanent Bans</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('registrations')}
              className={`min-h-[40px] px-4 py-2 inline-flex items-center gap-2 rounded-lg text-xs font-semibold cursor-pointer ${
                activeTab === 'registrations'
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-white text-zinc-700 border border-zinc-300 dark:bg-[#090909] dark:text-zinc-300 dark:border-white/15'
              }`}
            >
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              <span>Registrations &amp; Result Verification</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('appeals')}
              className={`min-h-[40px] px-4 py-2 inline-flex items-center gap-2 rounded-lg text-xs font-semibold cursor-pointer ${
                activeTab === 'appeals'
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-white text-zinc-700 border border-zinc-300 dark:bg-[#090909] dark:text-zinc-300 dark:border-white/15'
              }`}
            >
              <Gavel className="w-4 h-4" aria-hidden="true" />
              <span>Ban Appeals</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('rooms')}
              className={`min-h-[40px] px-4 py-2 inline-flex items-center gap-2 rounded-lg text-xs font-semibold cursor-pointer ${
                activeTab === 'rooms'
                  ? 'bg-[#EA580C] text-white'
                  : 'bg-white text-zinc-700 border border-zinc-300 dark:bg-[#090909] dark:text-zinc-300 dark:border-white/15'
              }`}
            >
              <KeyRound className="w-4 h-4" aria-hidden="true" />
              <span>Private Room Credentials</span>
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {actionBanner && (
          <div className="flex items-center gap-2 bg-emerald-50 dark:bg-[#102017] border border-emerald-300 dark:border-emerald-800/60 rounded-lg p-3.5 text-xs text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{actionBanner}</span>
          </div>
        )}

        {actionError && (
          <div
            role="alert"
            className="flex items-center gap-2 bg-red-50 dark:bg-[#231012] border border-red-300 dark:border-red-900/60 rounded-lg p-3.5 text-xs text-red-800 dark:text-red-300"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{actionError}</span>
          </div>
        )}

        {/* TAB 1: REPORTS & BANS */}
        {overview && activeTab === 'reports' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                Player Violation Reports ({overview.reports.length})
              </h2>

              {overview.reports.length === 0 ? (
                <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 text-xs text-zinc-600 dark:text-zinc-400">
                  No player reports submitted yet.
                </div>
              ) : (
                overview.reports.map((rpt) => (
                  <article
                    key={rpt.id}
                    className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-white/10 pb-2.5">
                      <div className="font-mono font-bold text-[#090909] dark:text-white">
                        {rpt.id} · Target UID {rpt.reportedGameUid} ({rpt.reportedPlayerName})
                      </div>
                      <span className="font-semibold uppercase text-[#B91C1C] dark:text-[#FF7518]">
                        {rpt.status.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <div className="text-zinc-700 dark:text-zinc-300 space-y-1">
                      <div>
                        <strong>Violation:</strong> {rpt.violationType} ·{' '}
                        <strong>Match:</strong> {rpt.tournamentName}
                      </div>
                      <div>
                        <strong>Reporter:</strong> {rpt.reporterName} (UID {rpt.reporterGameUid})
                      </div>
                      <p className="pt-1 leading-relaxed">{rpt.description}</p>
                      {rpt.evidenceUrl && isSafeHttpUrl(rpt.evidenceUrl) && (
                        <a
                          href={rpt.evidenceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#B91C1C] dark:text-[#FF7518] hover:underline pt-1"
                        >
                          <span>Inspect Evidence Link</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-white/10">
                      <input
                        type="text"
                        placeholder="Admin review notes..."
                        value={noteDrafts[rpt.id] ?? rpt.adminNotes}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [rpt.id]: e.target.value }))
                        }
                        className="w-full h-9 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-xs text-[#090909] dark:text-white"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleReportUpdate(rpt.id, 'under_suspicious_review')}
                          className="px-3 py-1.5 rounded-md font-semibold bg-[#EA580C] text-white cursor-pointer"
                        >
                          Flag Suspicious Activity
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReportUpdate(rpt.id, 'verified_violation')}
                          className="px-3 py-1.5 rounded-md font-semibold bg-[#B91C1C] text-white cursor-pointer"
                        >
                          Verify Violation
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReportUpdate(rpt.id, 'dismissed')}
                          className="px-3 py-1.5 rounded-md font-semibold bg-zinc-200 text-[#090909] dark:bg-white/10 dark:text-white cursor-pointer"
                        >
                          Dismiss
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setBanGameUid(rpt.reportedGameUid);
                            setBanPlayerName(rpt.reportedPlayerName);
                            setBanReason(rpt.violationType);
                            setBanReportId(rpt.id);
                          }}
                          className="px-3 py-1.5 rounded-md font-semibold border border-[#B91C1C] text-[#B91C1C] dark:border-[#FF7518] dark:text-[#FF7518] cursor-pointer"
                        >
                          Prefill Permanent Ban
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>

            {/* Permanent Ban Tool & Active Bans */}
            <div className="lg:col-span-5 space-y-6">
              <form
                onSubmit={handleIssueBan}
                className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/40 rounded-xl p-5 space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                  <Ban className="w-4 h-4" aria-hidden="true" />
                  <span>Rule 4 · Verified Permanent Ban</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#090909] dark:text-white">
                  Issue Permanent Website Ban
                </h3>

                <div className="space-y-3 text-xs">
                  <input
                    type="text"
                    required
                    value={banGameUid}
                    onChange={(e) => setBanGameUid(e.target.value)}
                    placeholder="Free Fire Game UID *"
                    className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 font-mono text-[#090909] dark:text-white"
                  />
                  <input
                    type="text"
                    value={banPlayerName}
                    onChange={(e) => setBanPlayerName(e.target.value)}
                    placeholder="Player IGN"
                    className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-[#090909] dark:text-white"
                  />
                  <input
                    type="text"
                    required
                    value={banReason}
                    onChange={(e) => setBanReason(e.target.value)}
                    placeholder="Confirmed violation reason *"
                    className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-[#090909] dark:text-white"
                  />
                  <textarea
                    required
                    minLength={8}
                    rows={3}
                    value={banEvidenceSummary}
                    onChange={(e) => setBanEvidenceSummary(e.target.value)}
                    placeholder="Verified evidence & suspicious-activity review summary *"
                    className="w-full p-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-[#090909] dark:text-white"
                  />
                  <label className="flex items-start gap-2.5 cursor-pointer text-zinc-700 dark:text-zinc-300">
                    <input
                      type="checkbox"
                      checked={banReviewConfirmed}
                      onChange={(e) => setBanReviewConfirmed(e.target.checked)}
                      className="mt-0.5 accent-[#B91C1C]"
                    />
                    <span>
                      I confirm suspicious activity and match evidence have been reviewed prior to issuing this permanent ban.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={banSubmitting || !banReviewConfirmed}
                    className="w-full min-h-[42px] px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] disabled:opacity-45 cursor-pointer"
                  >
                    {banSubmitting ? 'Issuing Ban...' : 'Issue Permanent Website Ban'}
                  </button>
                </div>
              </form>

              <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#090909] dark:text-white">
                  Ban Registry ({overview.bans.length})
                </h3>
                {overview.bans.length === 0 ? (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">No bans recorded.</p>
                ) : (
                  <div className="space-y-2.5 text-xs">
                    {overview.bans.map((ban) => (
                      <div
                        key={ban.id}
                        className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg p-3 space-y-1"
                      >
                        <div className="flex items-center justify-between font-mono font-bold">
                          <span className="text-[#090909] dark:text-white">
                            {ban.gameUid} ({ban.playerName})
                          </span>
                          <span className={ban.active ? 'text-[#B91C1C] dark:text-[#FF7518]' : 'text-emerald-600'}>
                            {ban.active ? 'ACTIVE BAN' : 'LIFTED'}
                          </span>
                        </div>
                        <div className="text-zinc-600 dark:text-zinc-400">{ban.reason}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: REGISTRATIONS & RESULT VERIFICATION */}
        {overview && activeTab === 'registrations' && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
              Locked Registrations &amp; Result Verification ({overview.registrations.length})
            </h2>

            {overview.registrations.length === 0 ? (
              <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 text-xs text-zinc-600 dark:text-zinc-400">
                No tournament registrations recorded yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {overview.registrations.map((reg) => (
                  <article
                    key={reg.id}
                    className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-white/10 pb-2.5">
                      <div>
                        <span className="font-mono font-bold text-[#B91C1C] dark:text-[#FF7518]">
                          {reg.registrationCode}
                        </span>{' '}
                        · <strong className="text-[#090909] dark:text-white">{reg.teamName}</strong>
                      </div>
                      <span className="uppercase font-semibold text-[#090909] dark:text-white">
                        {reg.verificationStatus.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="text-zinc-700 dark:text-zinc-300 space-y-1">
                      <div>
                        <strong>Tournament:</strong> {reg.tournamentName} ({reg.matchFormat})
                      </div>
                      <div>
                        <strong>Player:</strong> {reg.playerName} · UID{' '}
                        <span className="font-mono">{reg.gameUid}</span> · Lvl {reg.playerLevel} · Age {reg.playerAge}
                      </div>
                      <div>
                        <strong>Locked Roster:</strong> {reg.rosterMembers.join(' · ')}
                      </div>
                      <div className="font-mono text-zinc-500 dark:text-zinc-400">
                        Rules {reg.rulesVersion} accepted {new Date(reg.rulesAcceptedAt).toLocaleString()}
                      </div>
                      {reg.proofUrl && isSafeHttpUrl(reg.proofUrl) && (
                        <div className="pt-1">
                          <a
                            href={reg.proofUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#B91C1C] dark:text-[#FF7518] hover:underline"
                          >
                            <span>View Submitted Result Proof</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          {reg.proofNote && (
                            <span className="ml-2 text-zinc-600 dark:text-zinc-400">
                              ({reg.proofNote})
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-white/10">
                      <input
                        type="text"
                        placeholder="Verification / disqualification note..."
                        value={noteDrafts[reg.id] ?? reg.adminNote}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [reg.id]: e.target.value }))
                        }
                        className="w-full h-9 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-xs text-[#090909] dark:text-white"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleVerifyRegistration(reg.id, 'verify_result')}
                          className="px-3 py-1.5 rounded-md font-semibold bg-emerald-700 text-white cursor-pointer"
                        >
                          Verify Result
                        </button>
                        <button
                          type="button"
                          onClick={() => handleVerifyRegistration(reg.id, 'request_proof')}
                          className="px-3 py-1.5 rounded-md font-semibold bg-[#EA580C] text-white cursor-pointer"
                        >
                          Request Screenshot / Recording
                        </button>
                        <button
                          type="button"
                          onClick={() => handleVerifyRegistration(reg.id, 'disqualify')}
                          className="px-3 py-1.5 rounded-md font-semibold bg-[#B91C1C] text-white cursor-pointer"
                        >
                          Disqualify Player
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: BAN APPEALS */}
        {overview && activeTab === 'appeals' && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
              Ban Appeal Queue ({overview.appeals.length})
            </h2>

            {overview.appeals.length === 0 ? (
              <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 text-xs text-zinc-600 dark:text-zinc-400">
                No ban appeals submitted yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {overview.appeals.map((appeal) => (
                  <article
                    key={appeal.id}
                    className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-3 text-xs"
                  >
                    <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 pb-2.5">
                      <span className="font-mono font-bold text-[#090909] dark:text-white">
                        {appeal.id} · UID {appeal.gameUid} ({appeal.playerName})
                      </span>
                      <span className="uppercase font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                        {appeal.status}
                      </span>
                    </div>

                    <div className="text-zinc-700 dark:text-zinc-300 space-y-1">
                      <div>
                        <strong>Match / Context:</strong> {appeal.tournamentName}
                      </div>
                      <p className="leading-relaxed">{appeal.appealReason}</p>
                      {appeal.evidenceNote && (
                        <div className="text-zinc-600 dark:text-zinc-400">
                          <strong>Evidence Note:</strong> {appeal.evidenceNote}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-white/10">
                      <input
                        type="text"
                        placeholder="Decision note for player..."
                        value={noteDrafts[appeal.id] ?? appeal.adminDecisionNote}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [appeal.id]: e.target.value }))
                        }
                        className="w-full h-9 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-xs text-[#090909] dark:text-white"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleAppealDecision(appeal.id, 'approved')}
                          className="px-3 py-1.5 rounded-md font-semibold bg-emerald-700 text-white cursor-pointer"
                        >
                          Approve &amp; Lift Ban
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAppealDecision(appeal.id, 'rejected')}
                          className="px-3 py-1.5 rounded-md font-semibold bg-[#B91C1C] text-white cursor-pointer"
                        >
                          Reject Appeal
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PRIVATE ROOM CREDENTIALS */}
        {overview && activeTab === 'rooms' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handlePublishRoom}
              className="lg:col-span-5 bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/40 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <span>Rule 9 · Registered Participants Only</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                Publish Room ID &amp; Password
              </h2>

              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label htmlFor="room-tourney" className="font-semibold text-[#090909] dark:text-white">
                    Select Tournament
                  </label>
                  <select
                    id="room-tourney"
                    value={roomTournamentId}
                    onChange={(e) => setRoomTournamentId(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-[#090909] dark:text-white"
                  >
                    {TOURNAMENTS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="room-id-input" className="font-semibold text-[#090909] dark:text-white">
                    Room ID *
                  </label>
                  <input
                    id="room-id-input"
                    type="text"
                    required
                    value={roomIdInput}
                    onChange={(e) => setRoomIdInput(e.target.value)}
                    placeholder="e.g. 90481726"
                    className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 font-mono text-[#090909] dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="room-pass-input" className="font-semibold text-[#090909] dark:text-white">
                    Room Password *
                  </label>
                  <input
                    id="room-pass-input"
                    type="text"
                    required
                    value={roomPasswordInput}
                    onChange={(e) => setRoomPasswordInput(e.target.value)}
                    placeholder="e.g. TTX782"
                    className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 font-mono text-[#090909] dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={roomSaving}
                  className="w-full min-h-[42px] px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] cursor-pointer"
                >
                  {roomSaving ? 'Publishing...' : 'Publish Private Room Credentials'}
                </button>
              </div>
            </form>

            <div className="lg:col-span-7 bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-[#090909] dark:text-white">
                Published Tournament Rooms ({overview.rooms.length})
              </h3>
              {overview.rooms.length === 0 ? (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  No private Room IDs published yet.
                </p>
              ) : (
                <div className="space-y-3 text-xs">
                  {overview.rooms.map((rm) => (
                    <div
                      key={rm.tournamentId}
                      className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-semibold text-[#090909] dark:text-white">
                          {rm.tournamentName}
                        </div>
                        <div className="text-zinc-500 dark:text-zinc-400">
                          Updated {new Date(rm.updatedAt).toLocaleString()}
                        </div>
                      </div>
                      <div className="font-mono text-right">
                        <div className="text-[#090909] dark:text-white">ID: {rm.roomId}</div>
                        <div className="text-[#B91C1C] dark:text-[#FF7518]">
                          Pass: {rm.roomPassword}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
