import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Express, type Request, type Response, type NextFunction } from 'express';

export const RULES_VERSION = 'v2.1.0';

const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL
  ? path.join('/tmp', 'thetournax-data')
  : path.resolve(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'thetournax-db.json');

// Session signing secret from env with secure in-memory random fallback
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

export interface RegistrationRecord {
  id: string;
  registrationCode: string;
  tournamentId: string;
  tournamentName: string;
  category: string;
  matchFormat: string;
  playerName: string;
  gameUid: string;
  playerLevel: number;
  playerAge: number;
  teamName: string;
  rosterMembers: string[];
  whatsappNumber: string;
  rulesAccepted: boolean;
  rulesVersion: string;
  rulesAcceptedAt: string;
  teamLocked: boolean;
  teamLockedAt: string;
  verificationStatus: 'pending_review' | 'proof_requested' | 'verified' | 'disqualified';
  adminNote: string;
  proofUrl?: string;
  proofNote?: string;
  proofSubmittedAt?: string;
  createdAt: string;
}

export interface PlayerReport {
  id: string;
  reporterName: string;
  reporterGameUid: string;
  reportedPlayerName: string;
  reportedGameUid: string;
  tournamentName: string;
  violationType:
    | 'Hacks / Cheats / Scripts'
    | 'Fake Account / Impersonation'
    | 'Team Change After Registration'
    | 'Abusive Language / Harassment'
    | 'Late Arrival / Match Avoidance'
    | 'Other Rule Violation';
  description: string;
  evidenceUrl: string;
  status: 'pending_review' | 'under_suspicious_review' | 'verified_violation' | 'dismissed';
  adminNotes: string;
  createdAt: string;
  reviewedAt?: string;
}

export interface BanRecord {
  id: string;
  gameUid: string;
  playerName: string;
  reason: string;
  evidenceSummary: string;
  reportId?: string;
  banType: 'permanent';
  active: boolean;
  bannedAt: string;
  liftedAt?: string;
  liftedReason?: string;
}

export interface BanAppeal {
  id: string;
  gameUid: string;
  playerName: string;
  tournamentName: string;
  appealReason: string;
  evidenceNote: string;
  status: 'pending' | 'approved' | 'rejected';
  adminDecisionNote: string;
  createdAt: string;
  reviewedAt?: string;
}

export interface RoomCredential {
  tournamentId: string;
  tournamentName: string;
  roomId: string;
  roomPassword: string;
  updatedAt: string;
}

interface DatabaseState {
  adminPasscodeHash?: string;
  registrations: RegistrationRecord[];
  reports: PlayerReport[];
  bans: BanRecord[];
  appeals: BanAppeal[];
  rooms: Record<string, RoomCredential>;
}

const DEFAULT_DB: DatabaseState = {
  registrations: [],
  reports: [],
  bans: [],
  appeals: [],
  rooms: {},
};

let memoryDbCache: DatabaseState | null = null;

function ensureDb(): DatabaseState {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initial = memoryDbCache ? structuredClone(memoryDbCache) : structuredClone(DEFAULT_DB);
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
      memoryDbCache = initial;
      return structuredClone(initial);
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<DatabaseState>;
    const normalized: DatabaseState = {
      adminPasscodeHash: parsed.adminPasscodeHash,
      registrations: Array.isArray(parsed.registrations) ? parsed.registrations : [],
      reports: Array.isArray(parsed.reports) ? parsed.reports : [],
      bans: Array.isArray(parsed.bans) ? parsed.bans : [],
      appeals: Array.isArray(parsed.appeals) ? parsed.appeals : [],
      rooms: parsed.rooms && typeof parsed.rooms === 'object' ? parsed.rooms : {},
    };
    memoryDbCache = normalized;
    return normalized;
  } catch {
    if (!memoryDbCache) {
      memoryDbCache = structuredClone(DEFAULT_DB);
    }
    return structuredClone(memoryDbCache);
  }
}

function saveDb(state: DatabaseState): void {
  memoryDbCache = structuredClone(state);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpFile = `${DATA_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf8');
    fs.renameSync(tmpFile, DATA_FILE);
  } catch {
    // Fallback to in-memory cache if filesystem is unavailable
  }
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function cleanUid(val: unknown): string {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24);
}

function isSafeHttpUrl(val: string): boolean {
  if (!val) return true;
  try {
    const u = new URL(val);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasscodeHash(passcode: string, stored: string): boolean {
  const [salt, keyHex] = stored.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const expected = Buffer.from(keyHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function constantTimeCompare(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function signAdminToken(): string {
  const payload = {
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + 8 * 60 * 60 * 1000,
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return false;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  if (!constantTimeCompare(sig, expectedSig)) return false;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return payload.role === 'admin' && typeof payload.exp === 'number' && payload.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Invalid or expired admin session.' });
    return;
  }
  next();
}

const VALID_VIOLATIONS = new Set([
  'Hacks / Cheats / Scripts',
  'Fake Account / Impersonation',
  'Team Change After Registration',
  'Abusive Language / Harassment',
  'Late Arrival / Match Avoidance',
  'Other Rule Violation',
]);

export function createApiApp(): Express {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Public Rules Version Info
  app.get('/api/rules-meta', (_req: Request, res: Response) => {
    res.json({
      rulesVersion: RULES_VERSION,
      ruleCount: 15,
    });
  });

  // Player Tournament Registration (Enforces Age >= 16, Level >= 40, Mandatory Rules Acceptance, Ban Check & Team Lock)
  app.post('/api/registrations', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const tournamentId = cleanText(body.tournamentId, 80);
    const tournamentName = cleanText(body.tournamentName, 140);
    const category = cleanText(body.category, 80);
    const matchFormat = cleanText(body.matchFormat, 60);
    const playerName = cleanText(body.playerName, 60);
    const gameUid = cleanUid(body.gameUid);
    const teamName = cleanText(body.teamName, 60);
    const whatsappNumber = cleanText(body.whatsappNumber, 24);
    const playerLevel = Number(body.playerLevel);
    const playerAge = Number(body.playerAge);
    const rulesAccepted = body.rulesAccepted === true;
    const rulesVersion = cleanText(body.rulesVersion, 20);

    const rawRoster = Array.isArray(body.rosterMembers) ? body.rosterMembers : [];
    const rosterMembers = rawRoster
      .map((m) => cleanText(m, 60))
      .filter((m) => m.length > 0)
      .slice(0, 6);

    if (!rulesAccepted || rulesVersion !== RULES_VERSION) {
      res.status(400).json({
        error: 'You must read and accept the official THETOURNAX Rules & Regulations before registering.',
      });
      return;
    }

    if (!tournamentId || !tournamentName || !playerName || !gameUid || !teamName || !whatsappNumber) {
      res.status(400).json({
        error: 'All required player, Game UID, team name, and WhatsApp contact fields must be completed.',
      });
      return;
    }

    if (gameUid.length < 5) {
      res.status(400).json({
        error: 'Enter a valid Free Fire Game UID (at least 5 characters).',
      });
      return;
    }

    if (!Number.isFinite(playerLevel) || playerLevel < 40 || playerLevel > 120) {
      res.status(400).json({
        error: 'Minimum Free Fire player level is 40 to participate on THETOURNAX.',
      });
      return;
    }

    if (!Number.isFinite(playerAge) || playerAge < 16 || playerAge > 99) {
      res.status(400).json({
        error: 'Minimum player age is 16 years to participate on THETOURNAX.',
      });
      return;
    }

    const db = ensureDb();

    // Check permanent website ban
    const activeBan = db.bans.find(
      (b) => b.active && b.gameUid.toLowerCase() === gameUid.toLowerCase()
    );
    if (activeBan) {
      res.status(403).json({
        error: `Game UID ${gameUid} is permanently banned from THETOURNAX (${activeBan.reason}). Submit a Ban Appeal if you believe this is an error.`,
      });
      return;
    }

    // Prevent duplicate UID in the same tournament
    const duplicate = db.registrations.find(
      (r) => r.tournamentId === tournamentId && r.gameUid.toLowerCase() === gameUid.toLowerCase()
    );
    if (duplicate) {
      res.status(409).json({
        error: `Game UID ${gameUid} is already registered and Team Locked for this tournament (Code: ${duplicate.registrationCode}).`,
      });
      return;
    }

    const now = new Date().toISOString();
    const registrationCode = `TTX-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const newRecord: RegistrationRecord = {
      id: crypto.randomUUID(),
      registrationCode,
      tournamentId,
      tournamentName,
      category,
      matchFormat,
      playerName,
      gameUid,
      playerLevel,
      playerAge,
      teamName,
      rosterMembers: rosterMembers.length > 0 ? rosterMembers : [`${playerName} (${gameUid})`],
      whatsappNumber,
      rulesAccepted: true,
      rulesVersion: RULES_VERSION,
      rulesAcceptedAt: now,
      teamLocked: true,
      teamLockedAt: now,
      verificationStatus: 'pending_review',
      adminNote: '',
      createdAt: now,
    };

    db.registrations.unshift(newRecord);
    saveDb(db);

    res.status(201).json({ registration: newRecord });
  });

  // Enforce Team Lock on attempted registration roster/team edits
  app.patch('/api/registrations/:id', (req: Request, res: Response) => {
    const db = ensureDb();
    const reg = db.registrations.find((r) => r.id === req.params.id);
    if (!reg) {
      res.status(404).json({ error: 'Registration not found.' });
      return;
    }
    if (reg.teamLocked) {
      res.status(403).json({
        error: 'Team Lock active: No team, Game UID, or roster changes are permitted after successful tournament registration.',
      });
      return;
    }
    res.status(403).json({ error: 'Direct client modification is disabled.' });
  });

  // Lookup own registration status (requires matching registrationCode + gameUid)
  app.post('/api/registrations/lookup', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const registrationCode = cleanText(body.registrationCode, 30).toUpperCase();
    const gameUid = cleanUid(body.gameUid);

    if (!registrationCode || !gameUid) {
      res.status(400).json({ error: 'Registration code and Game UID are required.' });
      return;
    }

    const db = ensureDb();
    const reg = db.registrations.find(
      (r) =>
        r.registrationCode === registrationCode &&
        r.gameUid.toLowerCase() === gameUid.toLowerCase()
    );

    if (!reg) {
      res.status(404).json({ error: 'No matching tournament registration found.' });
      return;
    }

    res.json({ registration: reg });
  });

  // Submit Match Result Screenshot or Recording Proof (Preserves Team Lock; Only updates proof fields)
  app.post('/api/registrations/proof', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const registrationCode = cleanText(body.registrationCode, 30).toUpperCase();
    const gameUid = cleanUid(body.gameUid);
    const proofUrl = cleanText(body.proofUrl, 300);
    const proofNote = cleanText(body.proofNote, 300);

    if (!registrationCode || !gameUid || !proofUrl) {
      res.status(400).json({
        error: 'Registration code, Game UID, and screenshot/recording proof URL are required.',
      });
      return;
    }

    if (!isSafeHttpUrl(proofUrl)) {
      res.status(400).json({
        error: 'Proof URL must start with http:// or https://.',
      });
      return;
    }

    const db = ensureDb();
    const reg = db.registrations.find(
      (r) =>
        r.registrationCode === registrationCode &&
        r.gameUid.toLowerCase() === gameUid.toLowerCase()
    );

    if (!reg) {
      res.status(404).json({ error: 'No matching tournament registration found.' });
      return;
    }

    if (reg.verificationStatus === 'disqualified') {
      res.status(403).json({ error: 'Disqualified registrations cannot submit match proof.' });
      return;
    }

    reg.proofUrl = proofUrl;
    reg.proofNote = proofNote;
    reg.proofSubmittedAt = new Date().toISOString();
    saveDb(db);

    res.json({ registration: reg });
  });

  // Restricted Room ID & Password Access (Registered Participants Only)
  app.post('/api/room-access', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const tournamentId = cleanText(body.tournamentId, 80);
    const registrationCode = cleanText(body.registrationCode, 30).toUpperCase();
    const gameUid = cleanUid(body.gameUid);

    if (!tournamentId || !registrationCode || !gameUid) {
      res.status(400).json({
        error: 'Tournament ID, Registration Code, and Game UID are required to access Room credentials.',
      });
      return;
    }

    const db = ensureDb();

    const activeBan = db.bans.find(
      (b) => b.active && b.gameUid.toLowerCase() === gameUid.toLowerCase()
    );
    if (activeBan) {
      res.status(403).json({ error: 'Room access denied: Game UID is permanently banned.' });
      return;
    }

    const reg = db.registrations.find(
      (r) =>
        r.tournamentId === tournamentId &&
        r.registrationCode === registrationCode &&
        r.gameUid.toLowerCase() === gameUid.toLowerCase()
    );

    if (!reg) {
      res.status(403).json({
        error: 'Access denied: Room ID and password are only accessible to registered participants of this tournament.',
      });
      return;
    }

    if (reg.verificationStatus === 'disqualified') {
      res.status(403).json({
        error: 'Access denied: Your registration has been disqualified for a rule violation.',
      });
      return;
    }

    const room = db.rooms[tournamentId];
    if (!room || !room.roomId) {
      res.json({
        accessible: true,
        released: false,
        message:
          'Your registration is verified and Team Locked. Room ID and password will appear here as soon as the THETOURNAX admin publishes them.',
      });
      return;
    }

    res.json({
      accessible: true,
      released: true,
      roomId: room.roomId,
      roomPassword: room.roomPassword,
      updatedAt: room.updatedAt,
    });
  });

  // Public Report Player Submission
  app.post('/api/reports', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const reporterName = cleanText(body.reporterName, 60);
    const reporterGameUid = cleanUid(body.reporterGameUid);
    const reportedPlayerName = cleanText(body.reportedPlayerName, 60);
    const reportedGameUid = cleanUid(body.reportedGameUid);
    const tournamentName = cleanText(body.tournamentName, 140);
    const violationType = cleanText(body.violationType, 60) as PlayerReport['violationType'];
    const description = cleanText(body.description, 800);
    const evidenceUrl = cleanText(body.evidenceUrl, 300);

    if (
      !reporterName ||
      !reporterGameUid ||
      !reportedPlayerName ||
      !reportedGameUid ||
      !tournamentName ||
      !VALID_VIOLATIONS.has(violationType) ||
      description.length < 10
    ) {
      res.status(400).json({
        error: 'Complete all reporter, reported player UID, violation type, and detailed description fields (minimum 10 characters).',
      });
      return;
    }

    if (evidenceUrl && !isSafeHttpUrl(evidenceUrl)) {
      res.status(400).json({ error: 'Evidence link must be a valid http:// or https:// URL.' });
      return;
    }

    const db = ensureDb();
    const report: PlayerReport = {
      id: `RPT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      reporterName,
      reporterGameUid,
      reportedPlayerName,
      reportedGameUid,
      tournamentName,
      violationType,
      description,
      evidenceUrl,
      status: 'pending_review',
      adminNotes: '',
      createdAt: new Date().toISOString(),
    };

    db.reports.unshift(report);
    saveDb(db);
    res.status(201).json({ report });
  });

  // Public Player Ban / Disqualification / Suspicious Review Lookup by exact Game UID
  app.get('/api/player-status/:gameUid', (req: Request, res: Response) => {
    const gameUid = cleanUid(req.params.gameUid);
    if (!gameUid || gameUid.length < 5) {
      res.status(400).json({ error: 'Provide a valid Game UID.' });
      return;
    }

    const db = ensureDb();
    const activeBan = db.bans.find(
      (b) => b.active && b.gameUid.toLowerCase() === gameUid.toLowerCase()
    );
    const openReportsCount = db.reports.filter(
      (r) =>
        r.reportedGameUid.toLowerCase() === gameUid.toLowerCase() &&
        (r.status === 'pending_review' || r.status === 'under_suspicious_review')
    ).length;
    const disqualifiedCount = db.registrations.filter(
      (r) =>
        r.gameUid.toLowerCase() === gameUid.toLowerCase() &&
        r.verificationStatus === 'disqualified'
    ).length;
    const latestAppeal = db.appeals.find(
      (a) => a.gameUid.toLowerCase() === gameUid.toLowerCase()
    );

    res.json({
      gameUid,
      banned: Boolean(activeBan),
      banReason: activeBan ? activeBan.reason : null,
      bannedAt: activeBan ? activeBan.bannedAt : null,
      openReportsCount,
      disqualifiedCount,
      latestAppeal: latestAppeal
        ? {
            id: latestAppeal.id,
            status: latestAppeal.status,
            adminDecisionNote: latestAppeal.adminDecisionNote,
            createdAt: latestAppeal.createdAt,
          }
        : null,
    });
  });

  // Public Ban Appeal Submission
  app.post('/api/appeals', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const gameUid = cleanUid(body.gameUid);
    const playerName = cleanText(body.playerName, 60);
    const tournamentName = cleanText(body.tournamentName, 140);
    const appealReason = cleanText(body.appealReason, 800);
    const evidenceNote = cleanText(body.evidenceNote, 400);

    if (!gameUid || gameUid.length < 5 || !playerName || appealReason.length < 15) {
      res.status(400).json({
        error: 'Provide your Game UID, player name, and a detailed appeal explanation (at least 15 characters).',
      });
      return;
    }

    const db = ensureDb();
    const appeal: BanAppeal = {
      id: `APL-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      gameUid,
      playerName,
      tournamentName: tournamentName || 'General Platform Ban',
      appealReason,
      evidenceNote,
      status: 'pending',
      adminDecisionNote: '',
      createdAt: new Date().toISOString(),
    };

    db.appeals.unshift(appeal);
    saveDb(db);
    res.status(201).json({ appeal });
  });

  // Admin Auth Status (Env passcode vs First-run claim)
  app.get('/api/admin/auth-status', (_req: Request, res: Response) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() ?? '';
    if (envPasscode.length > 0) {
      res.json({ configured: true, mode: 'env' });
      return;
    }
    const db = ensureDb();
    if (db.adminPasscodeHash) {
      res.json({ configured: true, mode: 'claimed' });
      return;
    }
    res.json({ configured: false, mode: 'needs_setup' });
  });

  // First-Run Admin Claim (only allowed when ADMIN_PASSCODE env is unset and no hash claimed yet)
  app.post('/api/admin/claim', (req: Request, res: Response) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() ?? '';
    if (envPasscode.length > 0) {
      res.status(403).json({ error: 'Admin passcode is already managed via environment secrets.' });
      return;
    }

    const db = ensureDb();
    if (db.adminPasscodeHash) {
      res.status(403).json({ error: 'Admin passcode has already been claimed. Please sign in.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 128) {
      res.status(400).json({ error: 'Choose an admin passcode between 8 and 128 characters.' });
      return;
    }

    db.adminPasscodeHash = hashPasscode(passcode);
    saveDb(db);

    const token = signAdminToken();
    res.status(201).json({ token });
  });

  // Admin Login
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ error: 'Admin passcode is required.' });
      return;
    }

    const envPasscode = process.env.ADMIN_PASSCODE?.trim() ?? '';
    if (envPasscode.length > 0) {
      if (!constantTimeCompare(passcode, envPasscode)) {
        res.status(401).json({ error: 'Invalid admin passcode.' });
        return;
      }
      res.json({ token: signAdminToken() });
      return;
    }

    const db = ensureDb();
    if (!db.adminPasscodeHash) {
      res.status(400).json({ error: 'No admin passcode configured yet. Complete initial setup first.' });
      return;
    }

    if (!verifyPasscodeHash(passcode, db.adminPasscodeHash)) {
      res.status(401).json({ error: 'Invalid admin passcode.' });
      return;
    }

    res.json({ token: signAdminToken() });
  });

  // Protected Admin Overview
  app.get('/api/admin/overview', requireAdmin, (_req: Request, res: Response) => {
    const db = ensureDb();
    res.json({
      registrations: db.registrations,
      reports: db.reports,
      bans: db.bans,
      appeals: db.appeals,
      rooms: Object.values(db.rooms),
    });
  });

  // Admin: Review Report / Flag Suspicious Activity
  app.patch('/api/admin/reports/:id', requireAdmin, (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const status = cleanText(body.status, 40) as PlayerReport['status'];
    const adminNotes = cleanText(body.adminNotes, 400);

    const allowedStatuses = new Set([
      'pending_review',
      'under_suspicious_review',
      'verified_violation',
      'dismissed',
    ]);
    if (!allowedStatuses.has(status)) {
      res.status(400).json({ error: 'Invalid report status.' });
      return;
    }

    const db = ensureDb();
    const report = db.reports.find((r) => r.id === req.params.id);
    if (!report) {
      res.status(404).json({ error: 'Report not found.' });
      return;
    }

    report.status = status;
    report.adminNotes = adminNotes;
    report.reviewedAt = new Date().toISOString();
    saveDb(db);
    res.json({ report });
  });

  // Admin: Issue Permanent Website Ban (Requires Suspicious Activity Review & Evidence Verification)
  app.post('/api/admin/bans', requireAdmin, (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const gameUid = cleanUid(body.gameUid);
    const playerName = cleanText(body.playerName, 60);
    const reason = cleanText(body.reason, 200);
    const evidenceSummary = cleanText(body.evidenceSummary, 400);
    const reportId = cleanText(body.reportId, 40);
    const reviewConfirmed = body.reviewConfirmed === true;

    if (!reviewConfirmed) {
      res.status(400).json({
        error: 'Admins must confirm suspicious activity and evidence review before issuing a permanent website ban.',
      });
      return;
    }

    if (!gameUid || !reason || evidenceSummary.length < 8) {
      res.status(400).json({
        error: 'Game UID, violation reason, and verified evidence summary are required.',
      });
      return;
    }

    const db = ensureDb();
    const existing = db.bans.find(
      (b) => b.active && b.gameUid.toLowerCase() === gameUid.toLowerCase()
    );
    if (existing) {
      res.status(409).json({ error: `Game UID ${gameUid} already has an active permanent ban.` });
      return;
    }

    const now = new Date().toISOString();
    const ban: BanRecord = {
      id: `BAN-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      gameUid,
      playerName: playerName || `UID ${gameUid}`,
      reason,
      evidenceSummary,
      reportId: reportId || undefined,
      banType: 'permanent',
      active: true,
      bannedAt: now,
    };

    db.bans.unshift(ban);

    db.registrations.forEach((reg) => {
      if (reg.gameUid.toLowerCase() === gameUid.toLowerCase()) {
        reg.verificationStatus = 'disqualified';
        reg.adminNote = `Permanent ban issued: ${reason}`;
      }
    });

    if (reportId) {
      const rpt = db.reports.find((r) => r.id === reportId);
      if (rpt) {
        rpt.status = 'verified_violation';
        rpt.adminNotes = `Permanent ban ${ban.id} issued after review: ${evidenceSummary}`;
        rpt.reviewedAt = now;
      }
    }

    saveDb(db);
    res.status(201).json({ ban });
  });

  // Admin: Verify Match Result, Request Screenshot/Recording, or Disqualify Registration
  app.patch('/api/admin/registrations/:id/verify', requireAdmin, (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const action = cleanText(body.action, 40);
    const adminNote = cleanText(body.adminNote, 300);

    const statusMap: Record<string, RegistrationRecord['verificationStatus']> = {
      verify_result: 'verified',
      request_proof: 'proof_requested',
      disqualify: 'disqualified',
      reset_pending: 'pending_review',
    };

    const nextStatus = statusMap[action];
    if (!nextStatus) {
      res.status(400).json({ error: 'Invalid verification action.' });
      return;
    }

    const db = ensureDb();
    const reg = db.registrations.find((r) => r.id === req.params.id);
    if (!reg) {
      res.status(404).json({ error: 'Registration not found.' });
      return;
    }

    reg.verificationStatus = nextStatus;
    reg.adminNote = adminNote;
    saveDb(db);
    res.json({ registration: reg });
  });

  // Admin: Publish or Update Restricted Room ID & Password
  app.post('/api/admin/rooms', requireAdmin, (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const tournamentId = cleanText(body.tournamentId, 80);
    const tournamentName = cleanText(body.tournamentName, 140);
    const roomId = cleanText(body.roomId, 60);
    const roomPassword = cleanText(body.roomPassword, 60);

    if (!tournamentId || !roomId || !roomPassword) {
      res.status(400).json({ error: 'Tournament, Room ID, and Room Password are required.' });
      return;
    }

    const db = ensureDb();
    const room: RoomCredential = {
      tournamentId,
      tournamentName: tournamentName || tournamentId,
      roomId,
      roomPassword,
      updatedAt: new Date().toISOString(),
    };
    db.rooms[tournamentId] = room;
    saveDb(db);
    res.json({ room });
  });

  // Admin: Decide Ban Appeal (Approve -> Lift Ban, or Reject)
  app.patch('/api/admin/appeals/:id', requireAdmin, (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const decision = cleanText(body.decision, 20);
    const adminDecisionNote = cleanText(body.adminDecisionNote, 400);

    if (decision !== 'approved' && decision !== 'rejected') {
      res.status(400).json({ error: 'Decision must be approved or rejected.' });
      return;
    }

    const db = ensureDb();
    const appeal = db.appeals.find((a) => a.id === req.params.id);
    if (!appeal) {
      res.status(404).json({ error: 'Ban appeal not found.' });
      return;
    }

    const now = new Date().toISOString();
    appeal.status = decision;
    appeal.adminDecisionNote =
      adminDecisionNote ||
      (decision === 'approved'
        ? 'Ban lifted after appeal review.'
        : 'Ban upheld after evidence review.');
    appeal.reviewedAt = now;

    if (decision === 'approved') {
      db.bans.forEach((b) => {
        if (b.active && b.gameUid.toLowerCase() === appeal.gameUid.toLowerCase()) {
          b.active = false;
          b.liftedAt = now;
          b.liftedReason = appeal.adminDecisionNote;
        }
      });
    }

    saveDb(db);
    res.json({ appeal });
  });

  return app;
}
