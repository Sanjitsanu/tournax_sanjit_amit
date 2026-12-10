import { MessageCircle } from 'lucide-react';
import { Tournament } from '../types/tournament';
import { buildSupportWhatsAppUrl, buildTournamentWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppButtonProps {
  tournament?: Tournament;
  supportTopic?: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'compact' | 'header';
  className?: string;
}

export function WhatsAppButton({
  tournament,
  supportTopic,
  label,
  variant = 'primary',
  className = '',
}: WhatsAppButtonProps) {
  const href = tournament
    ? buildTournamentWhatsAppUrl(tournament)
    : buildSupportWhatsAppUrl(supportTopic);

  const defaultLabel = tournament ? 'WhatsApp Enquiry' : 'Join Tournament';
  const buttonText = label ?? defaultLabel;

  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap shrink-0 rounded-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7518] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#090909]';

  const variantStyles: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    primary:
      'min-h-[44px] px-5 py-2.5 text-sm text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] shadow-sm',
    secondary:
      'min-h-[44px] px-5 py-2.5 text-sm text-[#090909] bg-zinc-100 border border-zinc-300 hover:border-[#B91C1C] dark:text-white dark:bg-[#141418] dark:border-red-900/50 dark:hover:border-[#FF7518]',
    compact:
      'min-h-[40px] px-3.5 py-2 text-xs text-white bg-[#B91C1C] hover:bg-[#991B1B] dark:bg-[#B91C1C] dark:hover:bg-[#DC2626]',
    header:
      'min-h-[38px] px-4 py-2 text-xs text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C]',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        tournament
          ? `WhatsApp enquiry for ${tournament.name}`
          : `${buttonText} via WhatsApp`
      }
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{buttonText}</span>
    </a>
  );
}
