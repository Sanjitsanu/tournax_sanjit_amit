import {
  EntryFeeOption,
  GameMode,
  MatchFormat,
  ScoringRule,
  Tournament,
} from '../types/tournament';

const CUSTOM_TIERS: { entryFee: EntryFeeOption; prizePool: string }[] = [
  { entryFee: '₹50', prizePool: '₹90' },
  { entryFee: '₹100', prizePool: '₹180' },
  { entryFee: '₹200', prizePool: '₹360' },
  { entryFee: '₹500', prizePool: '₹800' },
  { entryFee: '₹1,000', prizePool: '₹1,800' },
];

const CUSTOM_FORMATS: MatchFormat[] = ['1 vs 1', '2 vs 2', '4 vs 4'];
const CUSTOM_MODES: GameMode[] = ['Headshot Only', 'Head + Body'];

// Real THETOURNAX esports jersey photography mapped by format & mode
const CUSTOM_PHOTOGRAPHY: Record<'1 vs 1' | '2 vs 2' | '4 vs 4', Record<'Headshot Only' | 'Head + Body', string[]>> = {
  '1 vs 1': {
    'Headshot Only': [
      '/src/assets/images/thetournax_solo_duelist_1796293453285.jpg',
      '/src/assets/images/thetournax_hero_squad_1796293452013.jpg',
    ],
    'Head + Body': [
      '/src/assets/images/thetournax_hero_squad_1796293452013.jpg',
      '/src/assets/images/thetournax_solo_duelist_1796293453285.jpg',
    ],
  },
  '2 vs 2': {
    'Headshot Only': [
      '/src/assets/images/thetournax_duo_ff_tv_1796294536005.jpg',
      '/src/assets/images/thetournax_solo_duelist_1796293453285.jpg',
    ],
    'Head + Body': [
      '/src/assets/images/thetournax_duo_ff_tv_1796294536005.jpg',
      '/src/assets/images/thetournax_gallery_bootcamp_1796293455441.jpg',
    ],
  },
  '4 vs 4': {
    'Headshot Only': [
      '/src/assets/images/thetournax_gallery_bootcamp_1796293455441.jpg',
      '/src/assets/images/thetournax_hero_squad_1796293452013.jpg',
    ],
    'Head + Body': [
      '/src/assets/images/thetournax_hero_squad_1796293452013.jpg',
      '/src/assets/images/thetournax_gallery_bootcamp_1796293455441.jpg',
    ],
  },
};

const HEADSHOT_ONLY_RULES: string[] = [
  'Headshot Only Enforcement: Only verified headshot eliminations count toward round victory. Intentional body-shot spam results in round forfeit.',
  'Restricted Explosives: Frag Grenades, Flashbangs, Smoke Grenades, and Double Vector / Charge Buster are disabled.',
  'Gloo Wall Rules: Competitive Gloo Wall usage is enabled; breaking cover using explosive utility is prohibited.',
  'Mobile Fair Play: Touch-screen mobile devices only. Emulators, scripts, GFX mods, or external adapters lead to immediate disqualification.',
];

const HEAD_BODY_RULES: string[] = [
  'Head + Body Combat: Standard competitive rules allowing both headshots and body shots across all rounds.',
  'Balanced Arsenal: Standard AR, SMG, Shotgun, and Sniper loadouts are permitted according to the custom lobby preset.',
  'Tactical Utility: Gloo Walls and standard throwables are permitted under fair competitive guidelines.',
  'Mobile Fair Play: Mobile devices only. Exploits, rooftop glitches, or unauthorized tools result in immediate disqualification.',
];

const BR_SCORING_RULES: ScoringRule[] = [
  {
    label: 'Per Kill',
    points: '1 Point',
    description: 'Each confirmed elimination awards 1 kill point.',
  },
  {
    label: 'Booyah',
    points: '5 Points',
    description: 'Securing the Booyah (#1 survival finish) awards 5 bonus points.',
  },
  {
    label: 'Formula',
    points: 'Kill Points + Booyah Points',
    description: 'Final leaderboard standing is calculated from Total Points.',
  },
];

const BR_RULES: string[] = [
  '20-Seat Battle Royale Lobby: All 20 participants compete simultaneously in a moderated Free Fire Battle Royale room.',
  'Scoring Rule: Per Kill = 1 Point and Booyah = 5 Points. Total Points = Kill Points + Booyah Points.',
  'Tiebreaker Policy: Tied Total Points are broken by Booyah count first, then highest Kill Points.',
  'Zero Teaming Policy: Cross-player teaming or third-party collaboration results in immediate removal from the lobby.',
  'Device Compliance: Mobile touch devices only; emulators and third-party scripts are strictly prohibited.',
];

const BIG_TOURNAMENT_RULES: string[] = [
  '16-Team Knockout Structure: Round of 16 (8 Matches) -> Quarter Finals (4 Matches) -> Semi Finals (2 Matches) -> Final (1 Match).',
  'Single-Elimination Progression: Winning teams advance to the next bracket stage until one championship team remains.',
  'Top 5 Prize Distribution: Prize pool covers 1st, 2nd, 3rd, 4th, and 5th ranked teams.',
  'Roster Verification: Full squad IGNs and UIDs are verified directly with THETOURNAX via WhatsApp prior to room entry.',
  'Anti-Cheat Standard: Mobile devices only. Any exploit, bug abuse, or unauthorized software disqualifies the entire roster.',
];

const COMMON_INSTRUCTIONS: string[] = [
  'Tap the WhatsApp Enquiry button to open a pre-filled message addressed to +91 7970978311.',
  'Send your Free Fire In-Game Name (IGN) and Player UID via WhatsApp to complete manual entry verification.',
  'Room ID, Password, and match coordination details are shared directly on WhatsApp by the THETOURNAX organizer desk.',
  'THETOURNAX operates without player login accounts or automated payment gateways; all entries and payouts are coordinated directly with organizers.',
];

const CANCELLATION_POLICY: string[] = [
  'Player Withdrawal: Participants wishing to withdraw before room creation should inform THETOURNAX on WhatsApp (+91 7970978311).',
  'Organizer Reschedule or Cancellation: If a match is postponed or cancelled due to Free Fire server maintenance or lobby technical issues, confirmed players are notified directly on WhatsApp.',
];

const REFUND_POLICY: string[] = [
  'No Automated On-Site Payments: THETOURNAX does not run an automated payment gateway on this website; all fee and prize settlements are handled directly through organizer verification.',
  'Organizer Cancellation Coverage: If a confirmed match is cancelled by THETOURNAX prior to lobby launch, verified entries are eligible for adjustment or refund via WhatsApp support or spjmanjit@gmail.com.',
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const customTournaments: Tournament[] = [];
let runningNumber = 1;

CUSTOM_FORMATS.forEach((format) => {
  CUSTOM_MODES.forEach((mode) => {
    CUSTOM_TIERS.forEach((tier, tierIdx) => {
      const formatShort = format.replace(/\s+/g, '');
      const name = `Custom ${format} · ${tier.entryFee} (${mode})`;
      const artworkPool = CUSTOM_PHOTOGRAPHY[format as '1 vs 1' | '2 vs 2' | '4 vs 4'][
        mode as 'Headshot Only' | 'Head + Body'
      ];
      const bannerImage = artworkPool[tierIdx % artworkPool.length];
      const isHeadshot = mode === 'Headshot Only';

      customTournaments.push({
        id: `tx-custom-${formatShort}-${isHeadshot ? 'hs' : 'hb'}-${tierIdx + 1}`,
        slug: slugify(`${format}-${mode}-${tier.entryFee}`),
        number: runningNumber++,
        name,
        category: 'Custom Tournament',
        matchFormat: format,
        gameMode: mode,
        entryFee: tier.entryFee,
        prizePool: tier.prizePool,
        bannerImage,
        prizeDistribution: [{ rank: 'Match Winner', amount: tier.prizePool }],
        shortDescription: `${format} custom duel in ${mode} mode with ${tier.entryFee} entry fee and ${tier.prizePool} winner prize pool.`,
        fullDescription: `${name} is a ${format} Free Fire Custom Tournament played under ${mode} rules on THETOURNAX. Entry fee is ${tier.entryFee} with a ${tier.prizePool} winner prize pool. Connect directly via WhatsApp for entry verification and room details.`,
        rules: isHeadshot ? HEADSHOT_ONLY_RULES : HEAD_BODY_RULES,
        instructions: COMMON_INSTRUCTIONS,
        cancellationPolicy: CANCELLATION_POLICY,
        refundPolicy: REFUND_POLICY,
        featured:
          (format === '1 vs 1' && mode === 'Headshot Only' && tier.entryFee === '₹100') ||
          (format === '2 vs 2' && mode === 'Head + Body' && tier.entryFee === '₹200') ||
          (format === '4 vs 4' && mode === 'Headshot Only' && tier.entryFee === '₹500'),
      });
    });
  });
});

const brTournaments: Tournament[] = [
  {
    id: 'tx-br-50',
    slug: 'br-tournament-50-entry',
    number: runningNumber++,
    name: 'BR Tournament – ₹50 Entry',
    category: 'Battle Royale (BR) Tournament',
    matchFormat: '20-Seat BR Lobby',
    gameMode: 'Battle Royale',
    entryFee: '₹50',
    prizePool: '₹750',
    seatCount: 20,
    bannerImage: '/src/assets/images/thetournax_br_arena_1796293453159.jpg',
    prizeDistribution: [
      { rank: '1st Prize', amount: '₹400' },
      { rank: '2nd Prize', amount: '₹200' },
      { rank: '3rd Prize', amount: '₹100' },
      { rank: '4th Prize', amount: '₹50' },
    ],
    scoringRules: BR_SCORING_RULES,
    shortDescription:
      '20-seat Battle Royale lobby with ₹50 entry, ₹750 total prize pool across Top 4 finishers, and Kill + Booyah scoring.',
    fullDescription:
      'BR Tournament – ₹50 Entry places 20 competitors into a full-map Free Fire Battle Royale lobby on THETOURNAX. Final standings follow our official scoring formula (Per Kill = 1 Point, Booyah = 5 Points) with prize payouts across 1st through 4th place totaling ₹750.',
    rules: BR_RULES,
    instructions: COMMON_INSTRUCTIONS,
    cancellationPolicy: CANCELLATION_POLICY,
    refundPolicy: REFUND_POLICY,
    featured: true,
  },
  {
    id: 'tx-br-100',
    slug: 'br-tournament-100-entry',
    number: runningNumber++,
    name: 'BR Tournament – ₹100 Entry',
    category: 'Battle Royale (BR) Tournament',
    matchFormat: '20-Seat BR Lobby',
    gameMode: 'Battle Royale',
    entryFee: '₹100',
    prizePool: '₹1,500',
    seatCount: 20,
    bannerImage: '/src/assets/images/thetournax_hero_squad_1796293452013.jpg',
    prizeDistribution: [
      { rank: '1st Prize', amount: '₹800' },
      { rank: '2nd Prize', amount: '₹400' },
      { rank: '3rd Prize', amount: '₹200' },
      { rank: '4th Prize', amount: '₹100' },
    ],
    scoringRules: BR_SCORING_RULES,
    shortDescription:
      '20-seat Battle Royale lobby with ₹100 entry, ₹1,500 total prize pool across Top 4 finishers, and Kill + Booyah scoring.',
    fullDescription:
      'BR Tournament – ₹100 Entry challenges 20 players in a tactical Battle Royale match on THETOURNAX. Total Points equal Kill Points (1 pt/kill) plus Booyah Points (5 pts), with Top 4 prizes totaling ₹1,500.',
    rules: BR_RULES,
    instructions: COMMON_INSTRUCTIONS,
    cancellationPolicy: CANCELLATION_POLICY,
    refundPolicy: REFUND_POLICY,
  },
  {
    id: 'tx-br-500',
    slug: 'br-tournament-500-entry',
    number: runningNumber++,
    name: 'BR Tournament – ₹500 Entry',
    category: 'Battle Royale (BR) Tournament',
    matchFormat: '20-Seat BR Lobby',
    gameMode: 'Battle Royale',
    entryFee: '₹500',
    prizePool: '₹7,500',
    seatCount: 20,
    bannerImage: '/src/assets/images/thetournax_gallery_bootcamp_1796293455441.jpg',
    prizeDistribution: [
      { rank: '1st Prize', amount: '₹4,000' },
      { rank: '2nd Prize', amount: '₹2,000' },
      { rank: '3rd Prize', amount: '₹1,000' },
      { rank: '4th Prize', amount: '₹500' },
    ],
    scoringRules: BR_SCORING_RULES,
    shortDescription:
      'High-stakes 20-seat Battle Royale lobby with ₹500 entry, ₹7,500 total prize pool across Top 4 finishers, and Kill + Booyah scoring.',
    fullDescription:
      'BR Tournament – ₹500 Entry is our premier 20-seat Battle Royale lobby on THETOURNAX featuring a ₹7,500 total prize pool distributed across the top 4 ranks under official Per Kill + Booyah scoring.',
    rules: BR_RULES,
    instructions: COMMON_INSTRUCTIONS,
    cancellationPolicy: CANCELLATION_POLICY,
    refundPolicy: REFUND_POLICY,
    featured: true,
  },
];

const bigTournaments: Tournament[] = [
  {
    id: 'tx-big-100',
    slug: 'big-tournament-16-teams-100-entry',
    number: runningNumber++,
    name: 'Big Tournament – ₹100 Entry (16 Teams)',
    category: 'Big Tournament – 16 Teams',
    matchFormat: '16-Team Knockout',
    gameMode: '16-Team Championship',
    entryFee: '₹100',
    prizePool: '₹1,200',
    teamCount: 16,
    bannerImage: '/src/assets/images/thetournax_champions_trophy_1796293455061.jpg',
    prizeDistribution: [
      { rank: '1st Prize', amount: '₹500' },
      { rank: '2nd Prize', amount: '₹300' },
      { rank: '3rd Prize', amount: '₹200' },
      { rank: '4th Prize', amount: '₹100' },
      { rank: '5th Prize', amount: '₹100' },
    ],
    shortDescription:
      '16-team knockout championship with ₹100 entry, ₹1,200 total prize pool, and Top 5 team prize tiers.',
    fullDescription:
      'Option A of the THETOURNAX Big Tournament – 16 Teams series features a full 16-team single-elimination bracket progressing from Round of 16 (8 matches) to the Grand Final, offering a ₹1,200 prize pool across the top 5 teams.',
    rules: BIG_TOURNAMENT_RULES,
    instructions: COMMON_INSTRUCTIONS,
    cancellationPolicy: CANCELLATION_POLICY,
    refundPolicy: REFUND_POLICY,
  },
  {
    id: 'tx-big-500',
    slug: 'big-tournament-16-teams-500-entry',
    number: runningNumber++,
    name: 'Big Tournament – ₹500 Entry (16 Teams)',
    category: 'Big Tournament – 16 Teams',
    matchFormat: '16-Team Knockout',
    gameMode: '16-Team Championship',
    entryFee: '₹500',
    prizePool: '₹6,000',
    teamCount: 16,
    bannerImage: '/src/assets/images/thetournax_br_arena_1796293453159.jpg',
    prizeDistribution: [
      { rank: '1st Prize', amount: '₹2,500' },
      { rank: '2nd Prize', amount: '₹1,500' },
      { rank: '3rd Prize', amount: '₹1,000' },
      { rank: '4th Prize', amount: '₹500' },
      { rank: '5th Prize', amount: '₹500' },
    ],
    shortDescription:
      '16-team knockout championship with ₹500 entry, ₹6,000 total prize pool, and Top 5 team prize tiers.',
    fullDescription:
      'Option B of the THETOURNAX Big Tournament – 16 Teams championship tests 16 squads across Round of 16, Quarter Finals, Semi Finals, and Final with a ₹6,000 prize pool distributed across the top 5 placements.',
    rules: BIG_TOURNAMENT_RULES,
    instructions: COMMON_INSTRUCTIONS,
    cancellationPolicy: CANCELLATION_POLICY,
    refundPolicy: REFUND_POLICY,
  },
  {
    id: 'tx-big-1000',
    slug: 'big-tournament-16-teams-1000-entry',
    number: runningNumber++,
    name: 'Big Tournament – ₹1,000 Entry (16 Teams)',
    category: 'Big Tournament – 16 Teams',
    matchFormat: '16-Team Knockout',
    gameMode: '16-Team Championship',
    entryFee: '₹1,000',
    prizePool: '₹12,000',
    teamCount: 16,
    bannerImage: '/src/assets/images/thetournax_hero_squad_1796293452013.jpg',
    prizeDistribution: [
      { rank: '1st Prize', amount: '₹5,000' },
      { rank: '2nd Prize', amount: '₹3,000' },
      { rank: '3rd Prize', amount: '₹2,000' },
      { rank: '4th Prize', amount: '₹1,000' },
      { rank: '5th Prize', amount: '₹1,000' },
    ],
    shortDescription:
      'Flagship 16-team knockout championship with ₹1,000 entry, ₹12,000 total prize pool, and Top 5 team prize tiers.',
    fullDescription:
      'Option C is the flagship THETOURNAX Big Tournament – 16 Teams championship featuring a complete 16-team knockout bracket and a ₹12,000 prize pool spanning 1st through 5th place.',
    rules: BIG_TOURNAMENT_RULES,
    instructions: COMMON_INSTRUCTIONS,
    cancellationPolicy: CANCELLATION_POLICY,
    refundPolicy: REFUND_POLICY,
    featured: true,
  },
];

export const CUSTOM_TOURNAMENTS: Tournament[] = customTournaments;
export const BR_TOURNAMENTS: Tournament[] = brTournaments;
export const BIG_TOURNAMENTS: Tournament[] = bigTournaments;

export const TOURNAMENTS: Tournament[] = [
  ...customTournaments,
  ...brTournaments,
  ...bigTournaments,
];
