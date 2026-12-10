export const RULES_VERSION = 'v2.1.0';
export const RULES_EFFECTIVE_DATE = '2026-12-03';

export interface OfficialRule {
  number: number;
  category: 'Eligibility' | 'Fair Play' | 'Registration' | 'Match Conduct' | 'Verification & Governance';
  title: string;
  description: string;
}

export const OFFICIAL_TOURNAMENT_RULES: OfficialRule[] = [
  {
    number: 1,
    category: 'Eligibility',
    title: 'Minimum Player Level: 40',
    description:
      'Minimum player level: 40. Every participating Free Fire account must have reached Level 40 or higher prior to entering any THETOURNAX tournament.',
  },
  {
    number: 2,
    category: 'Eligibility',
    title: 'Minimum Age: 16 Years',
    description:
      'Minimum age: 16 years. Players must be at least 16 years old at the time of registration to compete in THETOURNAX events.',
  },
  {
    number: 3,
    category: 'Fair Play',
    title: 'Zero Hacks, Cheats, Scripts, or Unfair Tools',
    description:
      'No hacks, cheats, scripts or unfair third-party tools. Any modified APK, auto-aim, wallhack, macro, GFX exploit, or emulator bypass is strictly prohibited.',
  },
  {
    number: 4,
    category: 'Fair Play',
    title: 'Permanent Website Ban for Confirmed Cheating',
    description:
      'Confirmed hack usage results in a permanent website ban after verification. Suspicious activity is reviewed by the admin team with evidence before a permanent ban is issued.',
  },
  {
    number: 5,
    category: 'Registration',
    title: 'Team Lock After Successful Registration',
    description:
      'No team changes after successful tournament registration. Once your team registration is confirmed, your roster and player IDs are locked for that tournament.',
  },
  {
    number: 6,
    category: 'Registration',
    title: 'Accurate Game ID and Team Details',
    description:
      'Players must register with their correct Game ID and team details. Submitting mismatched UIDs, wrong IGNs, or incomplete squad details voids match eligibility.',
  },
  {
    number: 7,
    category: 'Registration',
    title: 'No Fake Accounts or Impersonation',
    description:
      'No fake accounts or impersonation. Registering with stolen UIDs, smurf/fake profiles, or impersonating another player or team results in immediate disqualification.',
  },
  {
    number: 8,
    category: 'Match Conduct',
    title: 'Punctual Match Check-In',
    description:
      'Players must join matches on time. Late entries after lobby lock will not be re-hosted or accommodated once the match starts.',
  },
  {
    number: 9,
    category: 'Match Conduct',
    title: 'Restricted Room ID & Password Access',
    description:
      'Room ID and password should only be accessible to registered participants. Sharing private room credentials with non-registered players leads to disqualification.',
  },
  {
    number: 10,
    category: 'Verification & Governance',
    title: 'Admin Disqualification Authority',
    description:
      'Admin can disqualify players for verified rule violations across any Custom, Battle Royale, or 16-Team Knockout match.',
  },
  {
    number: 11,
    category: 'Verification & Governance',
    title: 'Admin Match Result Verification',
    description:
      'Match results must be verified by the admin before official leaderboard confirmation or prize settlement.',
  },
  {
    number: 12,
    category: 'Verification & Governance',
    title: 'Screenshot or Recording Proof Requirement',
    description:
      'Screenshot or recording may be requested for result verification or anti-cheat review. Failure to submit requested proof within the review window may forfeit placement.',
  },
  {
    number: 13,
    category: 'Registration',
    title: 'Transparent Refund, Cancellation & Disconnection Policies',
    description:
      'Clearly display refund, cancellation and disconnection policies before payment or tournament confirmation so every player knows match settlement terms in advance.',
  },
  {
    number: 14,
    category: 'Match Conduct',
    title: 'Respectful Sportsmanship',
    description:
      'No abusive language, harassment or cheating. Toxic behavior in room lobbies, voice chat, or support channels leads to immediate sanctions.',
  },
  {
    number: 15,
    category: 'Verification & Governance',
    title: 'Report Player & Ban Appeal System',
    description:
      'Provide a Report Player and Ban Appeal system so competitors can submit violation reports with proof and banned accounts can request an admin review.',
  },
];

export const PRE_PAYMENT_POLICIES = [
  {
    title: 'Refund Policy',
    points: [
      'Entry fees are refunded or adjusted only if a tournament is cancelled by THETOURNAX prior to match start.',
      'Players disqualified for verified rule violations (hacks, fake accounts, late entry, or toxic behavior) are not eligible for a refund.',
      'All entry verification is finalized only after reviewing these policies and accepting Rules & Regulations.',
    ],
  },
  {
    title: 'Cancellation Policy',
    points: [
      'THETOURNAX may reschedule or cancel a lobby due to Free Fire server maintenance, critical bugs, or insufficient verified participants.',
      'Player withdrawal requests must be submitted prior to room ID & password release; once a team is locked and room credentials are issued, entries cannot be cancelled.',
    ],
  },
  {
    title: 'Disconnection Policy',
    points: [
      'Players are responsible for stable internet connectivity and mobile battery prior to joining the custom room.',
      'Individual network drops, high ping, or device crashes during an active match do not trigger a match restart or lobby re-host.',
      'Room-wide server outages affecting all participants are reviewed by the admin for a verified rematch.',
    ],
  },
];
