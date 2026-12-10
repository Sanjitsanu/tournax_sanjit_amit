export interface SocialChannel {
  id: 'instagram' | 'facebook' | 'youtube';
  name: string;
  handle: string;
  description: string;
  href: string;
}

export const OFFICIAL_SOCIALS: SocialChannel[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@thetournax',
    description: 'Match highlights, jersey drops, player spotlights, and tournament announcements.',
    href: 'https://www.instagram.com/thetournax?gwpx=MW5kdjg1M2pjc3hpNQ==',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'THETOURNAX Official',
    description: 'Community updates, bracket recaps, and Free Fire tournament coverage.',
    href: 'https://www.facebook.com/share/1E7n8QKxEH/',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@thetournax',
    description: 'Championship VODs, custom room clutch reels, and grand final broadcasts.',
    href: 'https://www.youtube.com/@thetournax',
  },
];
