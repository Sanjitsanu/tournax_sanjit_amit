import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  FileWarning,
  KeyRound,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { PRE_PAYMENT_POLICIES, RULES_VERSION } from '../data/rules';
import { RegistrationRecord, RoomAccessResult, Tournament } from '../types/tournament';

interface TournamentRegistrationPanelProps {
  tournament: Tournament;
  onOpenRules: () => void;
  onOpenSupport: () => void;
}

function getSuggestedRosterSize(format: Tournament['matchFormat']): number {
  if (format === '1 vs 1') return 1;
  if (format === '2 vs 2') return 2;
  return 4;
}

function isSafeHttpUrl(val: string): boolean {
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function TournamentRegistrationPanel({
  tournament,
  onOpenRules,
  onOpenSupport,
}: TournamentRegistrationPanelProps) {
  const [activeTab, setActiveTab] = useState<'register' | 'room'>('register');

  // Registration form fields
  const [playerName, setPlayerName] = useState('');
  const [gameUid, setGameUid] = useState('');
  const [playerLevel, setPlayerLevel] = useState('40');
  const [playerAge, setPlayerAge] = useState('18');
  const [teamName, setTeamName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [rosterInput, setRosterInput] = useState('');
  const [rulesAccepted, setRulesAccepted] = useState(false);

  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);
  const [confirmedReg, setConfirmedReg] = useState<RegistrationRecord | null>(null);

  // Room Access & Verification Lookup state
  const [lookupCode, setLookupCode] = useState('');
  const [lookupUid, setLookupUid] = useState('');
  const [roomLoading, setRoomLoading] = useState(false);
  const [roomError, setRoomError] = useState<string | null>(null);
  const [roomAccess, setRoomAccess] = useState<RoomAccessResult | null>(null);
  const [lookupReg, setLookupReg] = useState<RegistrationRecord | null>(null);

  // Proof Submission state (Rule 12)
  const [proofUrl, setProofUrl] = useState('');
  const [proofNote, setProofNote] = useState('');
  const [proofLoading, setProofLoading] = useState(false);
  const [proofMessage, setProofMessage] = useState<string | null>(null);
  const [proofError, setProofError] = useState<string | null>(null);

  const suggestedRosterSize = useMemo(
    () => getSuggestedRosterSize(tournament.matchFormat),
    [tournament.matchFormat]
  );

  const levelNum = Number(playerLevel);
  const ageNum = Number(playerAge);
  const levelValid = Number.isFinite(levelNum) && levelNum >= 40 && levelNum <= 120;
  const ageValid = Number.isFinite(ageNum) && ageNum >= 16 && ageNum <= 99;

  const handleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setRegError(null);

    if (!rulesAccepted) {
      setRegError(
        'Registration cannot proceed without checking "I Agree to Rules & Regulations".'
      );
      return;
    }

    if (!levelValid) {
      setRegError('Minimum player level is 40 to compete in THETOURNAX tournaments.');
      return;
    }

    if (!ageValid) {
      setRegError('Minimum player age is 16 years to compete in THETOURNAX tournaments.');
      return;
    }

    const rosterMembers = rosterInput
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    setRegLoading(true);
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tournamentId: tournament.id,
          tournamentName: tournament.name,
          category: tournament.category,
          matchFormat: tournament.matchFormat,
          playerName,
          gameUid,
          playerLevel: levelNum,
          playerAge: ageNum,
          teamName,
          rosterMembers,
          whatsappNumber,
          rulesAccepted: true,
          rulesVersion: RULES_VERSION,
        }),
      });

      const data = (await res.json()) as { registration?: RegistrationRecord; error?: string };
      if (!res.ok || !data.registration) {
        setRegError(data.error || 'Unable to complete registration. Please check your details.');
        return;
      }

      setConfirmedReg(data.registration);
      setLookupCode(data.registration.registrationCode);
      setLookupUid(data.registration.gameUid);
      setLookupReg(data.registration);
    } catch {
      setRegError('Network error while submitting registration. Please try again.');
    } finally {
      setRegLoading(false);
    }
  };

  const handleCheckRoomAccess = async (e: FormEvent) => {
    e.preventDefault();
    setRoomError(null);
    setRoomAccess(null);
    setRoomLoading(true);

    try {
      const [roomRes, regRes] = await Promise.all([
        fetch('/api/room-access', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            tournamentId: tournament.id,
            registrationCode: lookupCode.trim().toUpperCase(),
            gameUid: lookupUid.trim(),
          }),
        }),
        fetch('/api/registrations/lookup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            registrationCode: lookupCode.trim().toUpperCase(),
            gameUid: lookupUid.trim(),
          }),
        }),
      ]);

      const roomData = (await roomRes.json()) as RoomAccessResult & { error?: string };
      const regData = (await regRes.json()) as { registration?: RegistrationRecord };

      if (regRes.ok && regData.registration) {
        setLookupReg(regData.registration);
      }

      if (!roomRes.ok) {
        setRoomError(
          roomData.error ||
            'Room ID and password are only accessible to registered participants of this tournament.'
        );
        return;
      }

      setRoomAccess(roomData);
    } catch {
      setRoomError('Unable to verify participant credentials right now.');
    } finally {
      setRoomLoading(false);
    }
  };

  const handleProofSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setProofError(null);
    setProofMessage(null);

    if (!proofUrl.trim() || !isSafeHttpUrl(proofUrl.trim())) {
      setProofError('Provide a valid http:// or https:// link to your screenshot or recording.');
      return;
    }

    setProofLoading(true);
    try {
      const res = await fetch('/api/registrations/proof', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationCode: lookupCode.trim().toUpperCase(),
          gameUid: lookupUid.trim(),
          proofUrl: proofUrl.trim(),
          proofNote: proofNote.trim(),
        }),
      });
      const data = (await res.json()) as { registration?: RegistrationRecord; error?: string };
      if (!res.ok || !data.registration) {
        setProofError(data.error || 'Could not submit verification proof.');
        return;
      }
      setLookupReg(data.registration);
      setProofMessage(
        'Screenshot / recording proof submitted for admin verification. Your team remains locked.'
      );
      setProofUrl('');
      setProofNote('');
    } catch {
      setProofError('Network error while submitting match proof.');
    } finally {
      setProofLoading(false);
    }
  };

  return (
    <section
      id="tournament-registration"
      className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-red-900/40 rounded-xl p-6 space-y-6"
    >
      {/* Header & Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Team Lock Enabled · Rules {RULES_VERSION}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#090909] dark:text-white">
            Tournament Registration &amp; Room Access
          </h2>
        </div>

        <div className="flex items-center gap-2 bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-lg p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('register')}
            className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'register'
                ? 'bg-[#B91C1C] text-white'
                : 'text-zinc-600 hover:text-[#090909] dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            Register Team
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('room')}
            className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'room'
                ? 'bg-[#EA580C] text-white'
                : 'text-zinc-600 hover:text-[#090909] dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            Room ID &amp; Proof
          </button>
        </div>
      </div>

      {activeTab === 'register' && (
        <>
          {confirmedReg ? (
            <div className="bg-white dark:bg-[#090909] border border-emerald-500/40 rounded-xl p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Registration Confirmed · Team Lock Active</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                    {confirmedReg.teamName}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Save your Registration Code and Game UID to unlock the private Room ID &amp; password when published.
                  </p>
                </div>

                <div className="bg-zinc-100 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-lg px-4 py-2.5 text-right">
                  <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Registration Code
                  </div>
                  <div className="font-mono text-lg font-bold text-[#B91C1C] dark:text-[#FF7518] tabular-nums">
                    {confirmedReg.registrationCode}
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-lg p-3 space-y-1">
                  <dt className="text-zinc-500 dark:text-zinc-400">Captain &amp; UID</dt>
                  <dd className="font-semibold text-[#090909] dark:text-white font-mono">
                    {confirmedReg.playerName} · {confirmedReg.gameUid}
                  </dd>
                </div>
                <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-lg p-3 space-y-1">
                  <dt className="text-zinc-500 dark:text-zinc-400">Eligibility Verified</dt>
                  <dd className="font-semibold text-[#090909] dark:text-white tabular-nums">
                    Level {confirmedReg.playerLevel} · Age {confirmedReg.playerAge}
                  </dd>
                </div>
                <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-lg p-3 space-y-1">
                  <dt className="text-zinc-500 dark:text-zinc-400">Rules Acceptance Logged</dt>
                  <dd className="font-mono font-semibold text-[#090909] dark:text-white tabular-nums">
                    {confirmedReg.rulesVersion} · {new Date(confirmedReg.rulesAcceptedAt).toLocaleString()}
                  </dd>
                </div>
              </dl>

              <div className="bg-red-50/70 dark:bg-[#1A1012] border border-red-200 dark:border-red-900/40 rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                  <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Team Locked ({new Date(confirmedReg.teamLockedAt).toLocaleString()}) — No roster or Game ID changes permitted
                  </span>
                </div>
                <p className="text-xs text-zinc-700 dark:text-zinc-300">
                  Locked Roster: {confirmedReg.rosterMembers.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('room')}
                  className="min-h-[42px] px-4 py-2 inline-flex items-center gap-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] cursor-pointer"
                >
                  <KeyRound className="w-4 h-4" aria-hidden="true" />
                  <span>Check Room ID &amp; Password</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmedReg(null)}
                  className="min-h-[42px] px-4 py-2 rounded-lg text-xs font-semibold text-[#090909] bg-zinc-100 border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#141418] dark:border-white/15 cursor-pointer"
                >
                  Register Another Squad
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-5">
              {/* Rule 13: Clear Pre-Payment Refund, Cancellation & Disconnection Notice */}
              <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                  <FileWarning className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Pre-Entry Policy Disclosure (Refund · Cancellation · Disconnection)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {PRE_PAYMENT_POLICIES.map((p) => (
                    <div key={p.title} className="space-y-1">
                      <div className="font-semibold text-[#090909] dark:text-white">{p.title}</div>
                      <p>{p.points[0]}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-player-name"
                    className="block text-xs font-semibold text-[#090909] dark:text-white"
                  >
                    In-Game Name (IGN) *
                  </label>
                  <input
                    id="reg-player-name"
                    type="text"
                    required
                    maxLength={60}
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="e.g. TTX_Blaze"
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-game-uid"
                    className="block text-xs font-semibold text-[#090909] dark:text-white"
                  >
                    Free Fire Game UID *
                  </label>
                  <input
                    id="reg-game-uid"
                    type="text"
                    required
                    minLength={5}
                    maxLength={24}
                    value={gameUid}
                    onChange={(e) => setGameUid(e.target.value)}
                    placeholder="e.g. 2489105321"
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm font-mono text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-level"
                    className="block text-xs font-semibold text-[#090909] dark:text-white"
                  >
                    Player Level (Min: 40) *
                  </label>
                  <input
                    id="reg-level"
                    type="number"
                    required
                    min={1}
                    max={120}
                    value={playerLevel}
                    onChange={(e) => setPlayerLevel(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm font-mono tabular-nums text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                  {!levelValid && (
                    <p className="text-[11px] text-[#B91C1C] dark:text-[#FF7518]">
                      Minimum player level required is 40.
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-age"
                    className="block text-xs font-semibold text-[#090909] dark:text-white"
                  >
                    Player Age (Min: 16 Years) *
                  </label>
                  <input
                    id="reg-age"
                    type="number"
                    required
                    min={10}
                    max={99}
                    value={playerAge}
                    onChange={(e) => setPlayerAge(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm font-mono tabular-nums text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                  {!ageValid && (
                    <p className="text-[11px] text-[#B91C1C] dark:text-[#FF7518]">
                      Minimum age required is 16 years.
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-team-name"
                    className="block text-xs font-semibold text-[#090909] dark:text-white"
                  >
                    Team / Player Tag *
                  </label>
                  <input
                    id="reg-team-name"
                    type="text"
                    required
                    maxLength={60}
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder={suggestedRosterSize === 1 ? 'Solo Entry Tag' : 'e.g. Red Vipers'}
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-whatsapp"
                    className="block text-xs font-semibold text-[#090909] dark:text-white"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="reg-whatsapp"
                    type="tel"
                    required
                    maxLength={24}
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm font-mono text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                </div>
              </div>

              {suggestedRosterSize > 1 && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-roster"
                    className="block text-xs font-semibold text-[#090909] dark:text-white"
                  >
                    Team Roster IGNs &amp; Game UIDs ({suggestedRosterSize}-player line-up, comma-separated)
                  </label>
                  <input
                    id="reg-roster"
                    type="text"
                    maxLength={300}
                    value={rosterInput}
                    onChange={(e) => setRosterInput(e.target.value)}
                    placeholder="e.g. Player1 (UID1), Player2 (UID2), Player3 (UID3), Player4 (UID4)"
                    className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#090909] border border-zinc-300 dark:border-white/15 text-sm text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Team Lock applies immediately upon registration — no team or UID substitutions allowed afterward.
                  </p>
                </div>
              )}

              {/* Mandatory Rules Acceptance Checkbox */}
              <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-red-900/40 rounded-lg p-4 space-y-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rulesAccepted}
                    onChange={(e) => setRulesAccepted(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#B91C1C] shrink-0 cursor-pointer"
                  />
                  <span className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    <strong className="text-[#090909] dark:text-white">
                      I Agree to Rules &amp; Regulations
                    </strong>{' '}
                    (<span className="font-mono">{RULES_VERSION}</span>) — I confirm my account is Level 40+, my age is 16+, all Game ID and team details are accurate, my roster will be permanently locked upon registration, and I accept the Refund, Cancellation &amp; Disconnection policies.
                  </span>
                </label>

                <div className="pl-7 flex flex-wrap items-center gap-4 text-xs">
                  <button
                    type="button"
                    onClick={onOpenRules}
                    className="font-semibold text-[#B91C1C] dark:text-[#FF7518] hover:underline cursor-pointer"
                  >
                    Read Full 15 Rules &amp; Regulations
                  </button>
                  <button
                    type="button"
                    onClick={onOpenSupport}
                    className="font-semibold text-zinc-600 dark:text-zinc-400 hover:underline cursor-pointer"
                  >
                    Report Player / Ban Appeal
                  </button>
                </div>
              </div>

              {regError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 bg-red-50 dark:bg-[#231012] border border-red-300 dark:border-red-900/60 rounded-lg p-3.5 text-xs text-red-800 dark:text-red-300"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{regError}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={regLoading || !rulesAccepted}
                  className="min-h-[44px] px-6 py-2.5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{regLoading ? 'Submitting & Locking Team...' : 'Submit Registration & Lock Team'}</span>
                </button>

                {!rulesAccepted && (
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    Accept Rules &amp; Regulations above to enable registration.
                  </span>
                )}
              </div>
            </form>
          )}
        </>
      )}

      {activeTab === 'room' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>Rule 9 · Registered Participants Only</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#090909] dark:text-white">
                Unlock Room ID &amp; Password
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                Room credentials remain restricted and are accessible exclusively to verified registered participants of {tournament.name}.
              </p>
            </div>

            <form onSubmit={handleCheckRoomAccess} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div className="space-y-1.5">
                <label
                  htmlFor="lookup-code"
                  className="block text-xs font-semibold text-[#090909] dark:text-white"
                >
                  Registration Code
                </label>
                <input
                  id="lookup-code"
                  type="text"
                  required
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  placeholder="TTX-XXXXXX"
                  className="w-full h-11 px-3.5 rounded-lg bg-zinc-50 dark:bg-[#141418] border border-zinc-300 dark:border-white/15 text-sm font-mono uppercase text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="lookup-uid"
                  className="block text-xs font-semibold text-[#090909] dark:text-white"
                >
                  Free Fire Game UID
                </label>
                <input
                  id="lookup-uid"
                  type="text"
                  required
                  value={lookupUid}
                  onChange={(e) => setLookupUid(e.target.value)}
                  placeholder="2489105321"
                  className="w-full h-11 px-3.5 rounded-lg bg-zinc-50 dark:bg-[#141418] border border-zinc-300 dark:border-white/15 text-sm font-mono text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                />
              </div>

              <button
                type="submit"
                disabled={roomLoading}
                className="h-11 px-5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] disabled:opacity-50 cursor-pointer whitespace-nowrap"
              >
                {roomLoading ? 'Verifying...' : 'Unlock Room Credentials'}
              </button>
            </form>

            {roomError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 bg-red-50 dark:bg-[#231012] border border-red-300 dark:border-red-900/60 rounded-lg p-3.5 text-xs text-red-800 dark:text-red-300"
              >
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{roomError}</span>
              </div>
            )}

            {roomAccess && (
              <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/15 rounded-lg p-4 space-y-2">
                {roomAccess.released ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">Private Room ID</div>
                      <div className="font-mono text-xl font-bold text-[#090909] dark:text-white tabular-nums">
                        {roomAccess.roomId}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">Room Password</div>
                      <div className="font-mono text-xl font-bold text-[#B91C1C] dark:text-[#FF7518] tabular-nums">
                        {roomAccess.roomPassword}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-zinc-700 dark:text-zinc-300">{roomAccess.message}</p>
                )}
              </div>
            )}
          </div>

          {lookupReg && (
            <div className="bg-white dark:bg-[#090909] border border-zinc-200 dark:border-white/10 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 pb-3">
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    Locked Registration Status ({lookupReg.registrationCode})
                  </div>
                  <div className="font-display text-lg font-bold text-[#090909] dark:text-white">
                    {lookupReg.teamName} · Status: {lookupReg.verificationStatus.replace('_', ' ')}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Team Locked</span>
                </span>
              </div>

              {lookupReg.adminNote && (
                <p className="text-xs text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-lg p-3">
                  Admin Note: {lookupReg.adminNote}
                </p>
              )}

              {lookupReg.verificationStatus !== 'disqualified' && (
                <form onSubmit={handleProofSubmit} className="space-y-3 pt-1">
                  <div className="text-xs font-semibold text-[#090909] dark:text-white flex items-center gap-2">
                    <Upload className="w-4 h-4 text-[#B91C1C] dark:text-[#FF7518]" aria-hidden="true" />
                    <span>Rule 12 · Submit Result Verification Screenshot / Recording Link</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="url"
                      required
                      value={proofUrl}
                      onChange={(e) => setProofUrl(e.target.value)}
                      placeholder="https://drive.google.com/... or screenshot link"
                      className="h-10 px-3 rounded-lg bg-zinc-50 dark:bg-[#141418] border border-zinc-300 dark:border-white/15 text-xs text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                    />
                    <input
                      type="text"
                      maxLength={300}
                      value={proofNote}
                      onChange={(e) => setProofNote(e.target.value)}
                      placeholder="Match kills / placement note (optional)"
                      className="h-10 px-3 rounded-lg bg-zinc-50 dark:bg-[#141418] border border-zinc-300 dark:border-white/15 text-xs text-[#090909] dark:text-white focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#FF7518]"
                    />
                  </div>
                  {proofError && (
                    <p className="text-xs text-[#B91C1C] dark:text-[#FF7518]">{proofError}</p>
                  )}
                  {proofMessage && (
                    <p className="text-xs text-emerald-700 dark:text-emerald-400">{proofMessage}</p>
                  )}
                  <button
                    type="submit"
                    disabled={proofLoading}
                    className="min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] disabled:opacity-50 cursor-pointer"
                  >
                    {proofLoading ? 'Uploading Link...' : 'Submit Verification Proof'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
