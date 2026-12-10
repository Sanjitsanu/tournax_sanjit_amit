export type TournamentCategory =
  | 'Custom Tournament'
  | 'Battle Royale (BR) Tournament'
  | 'Big Tournament – 16 Teams';

export type MatchFormat =
  | '1 vs 1'
  | '2 vs 2'
  | '4 vs 4'
  | '20-Seat BR Lobby'
  | '16-Team Knockout';

export type GameMode =
  | 'Headshot Only'
  | 'Head + Body'
  | 'Battle Royale'
  | '16-Team Championship';

export type EntryFeeOption = '₹50' | '₹100' | '₹200' | '₹500' | '₹1,000';

export type PageView =
  | 'home'
  | 'all'
  | 'custom'
  | 'br'
  | 'big'
  | 'rules'
  | 'support'
  | 'admin'
  | 'details'
  | 'about'
  | 'contact';

export type LegalDocType = 'privacy' | 'terms' | 'responsible';

export interface PrizeTier {
  rank: string;
  amount: string;
}

export interface ScoringRule {
  label: string;
  points: string;
  description: string;
}

export interface Tournament {
  id: string;
  slug: string;
  number: number;
  name: string;
  category: TournamentCategory;
  matchFormat: MatchFormat;
  gameMode: GameMode;
  entryFee: EntryFeeOption;
  prizePool: string;
  bannerImage: string;
  seatCount?: number;
  teamCount?: number;
  prizeDistribution: PrizeTier[];
  scoringRules?: ScoringRule[];
  shortDescription: string;
  fullDescription: string;
  rules: string[];
  instructions: string[];
  cancellationPolicy: string[];
  refundPolicy: string[];
  featured?: boolean;
}

export interface CategoryInfo {
  id: TournamentCategory;
  view: Exclude<PageView, 'home' | 'all' | 'rules' | 'support' | 'admin' | 'details' | 'about' | 'contact'>;
  name: TournamentCategory;
  count: number;
  summary: string;
  highlights: string[];
  bannerImage: string;
}

export interface TournamentFilterState {
  search: string;
  category: TournamentCategory | 'All';
  matchFormat: MatchFormat | 'All';
  gameMode: GameMode | 'All';
  entryFee: EntryFeeOption | 'All';
}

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

export type ReportViolationType =
  | 'Hacks / Cheats / Scripts'
  | 'Fake Account / Impersonation'
  | 'Team Change After Registration'
  | 'Abusive Language / Harassment'
  | 'Late Arrival / Match Avoidance'
  | 'Other Rule Violation';

export interface PlayerReport {
  id: string;
  reporterName: string;
  reporterGameUid: string;
  reportedPlayerName: string;
  reportedGameUid: string;
  tournamentName: string;
  violationType: ReportViolationType;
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

export interface RoomAccessResult {
  accessible: boolean;
  released: boolean;
  message?: string;
  roomId?: string;
  roomPassword?: string;
  updatedAt?: string;
}

export interface PlayerStatusLookup {
  gameUid: string;
  banned: boolean;
  banReason: string | null;
  bannedAt: string | null;
  openReportsCount: number;
  disqualifiedCount: number;
  latestAppeal: {
    id: string;
    status: BanAppeal['status'];
    adminDecisionNote: string;
    createdAt: string;
  } | null;
}
