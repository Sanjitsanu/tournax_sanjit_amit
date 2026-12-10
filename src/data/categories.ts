import { CategoryInfo } from '../types/tournament';

export const TOURNAMENT_CATEGORIES: CategoryInfo[] = [
  {
    id: 'Custom Tournament',
    view: 'custom',
    name: 'Custom Tournament',
    count: 30,
    summary:
      '30 competitive custom room options across 1 vs 1, 2 vs 2, and 4 vs 4 formats with separate Headshot Only and Head + Body modes.',
    highlights: [
      'Formats: 1 vs 1, 2 vs 2, 4 vs 4',
      'Modes: Headshot Only & Head + Body',
      'Entry Tiers: ₹50 to ₹1,000',
    ],
    bannerImage: '/src/assets/images/thetournax_duo_ff_tv_1796294536005.jpg',
  },
  {
    id: 'Battle Royale (BR) Tournament',
    view: 'br',
    name: 'Battle Royale (BR) Tournament',
    count: 3,
    summary:
      'Three 20-seat Battle Royale lobbies featuring 4-tier prize distribution and transparent Kill + Booyah point scoring.',
    highlights: [
      'Lobby Size: 20 Seats',
      'Scoring: 1 Pt/Kill + 5 Pts/Booyah',
      'Entry Tiers: ₹50, ₹100, ₹500',
    ],
    bannerImage: '/src/assets/images/thetournax_br_arena_1796293453159.jpg',
  },
  {
    id: 'Big Tournament – 16 Teams',
    view: 'big',
    name: 'Big Tournament – 16 Teams',
    count: 3,
    summary:
      'Premier 16-team knockout championship bracket progressing from Round of 16 through Quarter Finals, Semi Finals, and Grand Final.',
    highlights: [
      'Bracket: 16 Teams Single-Elimination',
      'Top 5 Ranked Prize Tiers',
      'Entry Tiers: ₹100, ₹500, ₹1,000',
    ],
    bannerImage: '/src/assets/images/thetournax_champions_trophy_1796293455061.jpg',
  },
];
