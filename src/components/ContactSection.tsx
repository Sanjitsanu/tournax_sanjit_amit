import { Mail, MessageCircle, Share2, ExternalLink } from 'lucide-react';
import { OFFICIAL_SOCIALS } from '../utils/social';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from '../utils/whatsapp';
import { FacebookIcon, InstagramIcon, YouTubeIcon } from './SocialIcons';
import { WhatsAppButton } from './WhatsAppButton';

interface ContactSectionProps {
  isStandalone?: boolean;
}

export function ContactSection({ isStandalone = false }: ContactSectionProps) {
  const HeadingTag = isStandalone ? 'h1' : 'h2';

  const renderSocialIcon = (id: 'instagram' | 'facebook' | 'youtube') => {
    if (id === 'instagram') return <InstagramIcon className="w-4 h-4 shrink-0" />;
    if (id === 'facebook') return <FacebookIcon className="w-4 h-4 shrink-0" />;
    return <YouTubeIcon className="w-4 h-4 shrink-0" />;
  };

  return (
    <section id="contact" className="bg-white dark:bg-[#090909] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FF7518]">
            Contact &amp; Support
          </p>
          <HeadingTag className="font-display font-extrabold text-3xl sm:text-4xl text-[#090909] dark:text-white tracking-tight text-balance">
            Direct Player Coordination via WhatsApp &amp; Email
          </HeadingTag>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Need help with tournament registration instructions, custom room details, or rules? Reach the THETOURNAX organizer desk directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* WhatsApp Card */}
          <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-lg bg-red-50 border border-red-200 text-[#B91C1C] dark:bg-[#1F1215] dark:border-red-900/45 dark:text-[#FF7518] flex items-center justify-center">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                WhatsApp Support Desk
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Primary channel for tournament entry instructions, custom room details, and player support queries.
              </p>
              <div className="pt-1 font-mono text-base font-semibold text-[#090909] dark:text-white tabular-nums">
                {WHATSAPP_DISPLAY}
              </div>
            </div>

            <WhatsAppButton
              variant="primary"
              label="Chat on WhatsApp"
              supportTopic="General Tournament Support"
              className="w-full"
            />
          </div>

          {/* Email Card */}
          <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-lg bg-red-50 border border-red-200 text-[#B91C1C] dark:bg-[#1F1215] dark:border-red-900/45 dark:text-[#FF7518] flex items-center justify-center">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                Official Email
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                For community partnerships, rule inquiries, and platform feedback, reach our team directly by email.
              </p>
              <div className="pt-1 font-mono text-sm sm:text-base font-semibold text-[#090909] dark:text-white break-all">
                {CONTACT_EMAIL}
              </div>
            </div>

            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('THETOURNAX Tournament Inquiry')}`}
              className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold text-[#090909] bg-white border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#1B1B22] dark:border-white/15 dark:hover:border-[#FF7518] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Send Email</span>
            </a>
          </div>

          {/* Official Social Channels Card */}
          <div className="bg-zinc-50 dark:bg-[#141418] border border-zinc-200 dark:border-white/10 rounded-xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-lg bg-red-50 border border-red-200 text-[#B91C1C] dark:bg-[#1F1215] dark:border-red-900/45 dark:text-[#FF7518] flex items-center justify-center">
                <Share2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#090909] dark:text-white">
                Official Social Channels
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Follow THETOURNAX updates, match highlights, and tournament announcements across Instagram, Facebook, and YouTube.
              </p>
            </div>

            <div className="space-y-2.5">
              {OFFICIAL_SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3.5 py-2 bg-white border border-zinc-200 hover:border-[#B91C1C] dark:bg-[#090909] dark:border-white/10 dark:hover:border-[#FF7518] rounded-lg flex items-center justify-between gap-3 text-xs transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[#B91C1C] dark:text-[#FF7518]">
                      {renderSocialIcon(social.id)}
                    </span>
                    <div className="min-w-0">
                      <div className="font-semibold text-[#090909] dark:text-white truncate">
                        {social.name}
                      </div>
                      <div className="text-zinc-500 dark:text-zinc-400 truncate">
                        {social.handle}
                      </div>
                    </div>
                  </div>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
