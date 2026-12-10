import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LegalDocType } from '../types/tournament';

interface LegalModalProps {
  docType: LegalDocType | null;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<
  LegalDocType,
  { title: string; updated: string; paragraphs: string[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'THETOURNAX Platform Policy',
    paragraphs: [
      'THETOURNAX operates without player login systems, user registration accounts, or personal profile databases. You can browse all Custom, Battle Royale, and Big Tournament tiers freely without creating an account.',
      'When you tap a WhatsApp Enquiry button, WhatsApp opens with a pre-filled inquiry message addressed to +91 7970978311 that you review and choose whether to send manually.',
      'THETOURNAX does not collect payments, process bank cards, or store financial credentials on this website.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'THETOURNAX Tournament Rules',
    paragraphs: [
      'All entry fee tiers, prize pools, and match formats on THETOURNAX (Custom Tournaments, Battle Royale, and Big Tournament – 16 Teams) are coordinated directly via official WhatsApp verification (+91 7970978311).',
      'Participants must comply with all game-mode rules (Headshot Only, Head + Body, Battle Royale Kill + Booyah scoring, and 16-Team Knockout rules). Cheating, emulators, or bug abuse result in immediate disqualification.',
      'THETOURNAX is an independent community tournament platform and is not affiliated with, sponsored by, or endorsed by Garena or Free Fire.',
    ],
  },
  responsible: {
    title: 'Responsible Gaming Notice',
    updated: 'Community Fair-Play Standard',
    paragraphs: [
      'THETOURNAX promotes fair, skill-based esports competition across Headshot Only, Head + Body, Battle Royale (1 Pt/Kill + 5 Pts/Booyah), and 16-Team Knockout formats.',
      'Maintain healthy play habits, communicate respectfully with lobby organizers and competitors, and verify all match credentials exclusively through official THETOURNAX channels.',
      'For manual verification or fair-play reports, reach THETOURNAX support on WhatsApp (+91 7970978311) or email (spjmanjit@gmail.com).',
    ],
  },
};

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const content = LEGAL_CONTENT[docType];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-[#141418] border border-zinc-200 dark:border-red-900/45 rounded-xl p-6 sm:p-8 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-4">
          <div>
            <p className="text-xs font-medium text-[#B91C1C] dark:text-[#FF7518]">
              {content.updated}
            </p>
            <h2
              id="legal-modal-title"
              className="font-display text-3xl font-bold text-[#090909] dark:text-white mt-1"
            >
              {content.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${content.title}`}
            className="w-10 h-10 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-600 hover:text-[#B91C1C] dark:bg-[#1B1B22] dark:border-white/10 dark:text-zinc-400 dark:hover:text-[#FF7518] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          {content.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-5 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
