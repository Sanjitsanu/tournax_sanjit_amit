import { useState } from 'react';
import { ExternalLink, MessageCircle, Trophy } from 'lucide-react';
import { OFFICIAL_SOCIALS } from '../utils/social';
import { FacebookIcon, InstagramIcon, YouTubeIcon } from './SocialIcons';
import { WhatsAppButton } from './WhatsAppButton';

export function FollowUsSection() {
  const [bannerImgError, setBannerImgError] = useState(false);

  const renderIcon = (id: 'instagram' | 'facebook' | 'youtube') => {
    if (id === 'instagram') return <InstagramIcon className="w-5 h-5" />;
    if (id === 'facebook') return <FacebookIcon className="w-5 h-5" />;
    return <YouTubeIcon className="w-5 h-5" />;
  };

  return (
    <section
      aria-label="Follow THETOURNAX and Direct Registration Banner"
      className="bg-zinc-100 dark:bg-[#101014] border-t border-zinc-200 dark:border-red-900/35 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Promotional / WhatsApp Registration Banner */}
        <div className="relative rounded-xl overflow-hidden border border-zinc-300 dark:border-red-900/45 bg-[#090909]">
          {!bannerImgError ? (
            <img
              src="/src/assets/images/thetournax_duo_ff_tv_1796294536005.jpg"
              alt="THETOURNAX players competing in Free Fire tournament"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setBannerImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
            />
          ) : null}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/90 to-[#2A0808]/85"
          />

          <div className="relative p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF7518]">
                <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Direct WhatsApp Entry Desk · +91 7970978311</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight text-balance">
                Ready to Prove Your Skills on THETOURNAX?
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Select any Custom, Battle Royale, or 16-Team tournament and verify your Free Fire IGN and UID directly with the THETOURNAX organizer desk on WhatsApp—no account signup required.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <WhatsAppButton
                variant="primary"
                label="Join Tournament Now"
                supportTopic="Tournament Registration Instructions"
              />
            </div>
          </div>
        </div>

        {/* Follow Us Social Media Hub */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
                Official Community Channels
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight">
                Follow Us
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
              Connect with THETOURNAX on Instagram, Facebook, and YouTube for tournament highlights, match clips, and community announcements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFICIAL_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white dark:bg-[#141418] border border-zinc-200 hover:border-[#B91C1C] dark:border-white/10 dark:hover:border-[#FF7518] rounded-xl p-6 flex flex-col justify-between gap-5 transition-all duration-150"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-lg bg-red-50 border border-red-200 text-[#B91C1C] dark:bg-[#1F1215] dark:border-red-900/45 dark:text-[#FF7518] flex items-center justify-center transition-colors">
                      {renderIcon(social.id)}
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-zinc-400 group-hover:text-[#B91C1C] dark:group-hover:text-[#FF7518] transition-colors"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                      {social.name}
                    </h3>
                    <p className="text-xs font-mono text-[#B91C1C] dark:text-[#FF7518] mt-0.5">
                      {social.handle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {social.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#090909] dark:text-white group-hover:text-[#B91C1C] dark:group-hover:text-[#FF7518]">
                  <span>Follow on {social.name}</span>
                  <MessageCircle className="w-3.5 h-3.5 opacity-0" aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
