import { useState } from 'react';
import { LegalDocType, PageView } from '../types/tournament';
import { OFFICIAL_SOCIALS } from '../utils/social';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, buildSupportWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { FacebookIcon, InstagramIcon, YouTubeIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (view: PageView) => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const [bgError, setBgError] = useState(false);

  const renderSocialIcon = (id: 'instagram' | 'facebook' | 'youtube') => {
    if (id === 'instagram') return <InstagramIcon className="w-4 h-4 shrink-0" />;
    if (id === 'facebook') return <FacebookIcon className="w-4 h-4 shrink-0" />;
    return <YouTubeIcon className="w-4 h-4 shrink-0" />;
  };

  return (
    <footer className="relative overflow-hidden bg-[#090909] border-t border-red-900/45 text-sm text-zinc-300">
      {!bgError && (
        <img
          src="/src/assets/images/thetournax_br_arena_1796293453159.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-15 pointer-events-none"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#090909]/90 via-[#090909]/95 to-[#090909]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center"
            >
              <BrandLogo size="md" forceDarkSurface />
            </a>

            <p className="text-xs font-semibold tracking-wider text-[#FF7518]">
              PLAY. COMPETE. DOMINATE.
            </p>

            <p className="text-xs leading-relaxed text-zinc-400">
              THETOURNAX is an esports tournament platform dedicated to competitive Free Fire gaming, bringing players and teams together through exciting tournaments and competitive battles.
            </p>

            {/* Social Media Icons in Footer */}
            <div className="flex items-center gap-2.5 pt-1">
              {OFFICIAL_SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow THETOURNAX on ${social.name}`}
                  title={social.name}
                  className="w-10 h-10 rounded-lg bg-[#141418] border border-red-900/45 text-white hover:border-[#FF7518] hover:text-[#FF7518] inline-flex items-center justify-center transition-colors"
                >
                  {renderSocialIcon(social.id)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#FF7518] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('all')}
                  className="hover:text-[#FF7518] transition-colors cursor-pointer"
                >
                  Tournaments
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('rules')}
                  className="hover:text-[#FF7518] transition-colors cursor-pointer"
                >
                  Rules &amp; Regulations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('support')}
                  className="hover:text-[#FF7518] transition-colors cursor-pointer"
                >
                  Report Player &amp; Ban Appeals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="hover:text-[#FF7518] transition-colors cursor-pointer"
                >
                  Admin Panel
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#FF7518] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#FF7518] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Social & Categories */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-white">
              Social &amp; Categories
            </h3>
            <ul className="space-y-2 text-xs">
              {OFFICIAL_SOCIALS.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#FF7518] transition-colors"
                  >
                    {renderSocialIcon(social.id)}
                    <span>{social.name}</span>
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onNavigate('custom')}
                  className="hover:text-[#FF7518] transition-colors text-left cursor-pointer"
                >
                  Custom Tournament (30 Options)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('br')}
                  className="hover:text-[#FF7518] transition-colors text-left cursor-pointer"
                >
                  Battle Royale (BR) Tournament
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('big')}
                  className="hover:text-[#FF7518] transition-colors text-left cursor-pointer"
                >
                  Big Tournament – 16 Teams
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-white">
              Contact &amp; Policies
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-[#FF7518] transition-colors break-all"
                >
                  Email: {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={buildSupportWhatsAppUrl('THETOURNAX Support')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF7518] transition-colors font-mono tabular-nums"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-[#FF7518] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-[#FF7518] transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('responsible')}
                  className="hover:text-[#FF7518] transition-colors cursor-pointer"
                >
                  Responsible Gaming Notice
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-zinc-400">
          <p className="max-w-3xl leading-relaxed">
            Disclaimer: THETOURNAX is an independent community tournament platform and is not affiliated with or endorsed by Garena or Free Fire.
          </p>
          <p className="whitespace-nowrap shrink-0">
            &copy; {new Date().getFullYear()} THETOURNAX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
