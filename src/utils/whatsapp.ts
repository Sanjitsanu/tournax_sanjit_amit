import { Tournament } from '../types/tournament';

export const WHATSAPP_PHONE = '917970978311';
export const WHATSAPP_DISPLAY = '+91 7970978311';
export const CONTACT_EMAIL = 'spjmanjit@gmail.com';

export function buildTournamentWhatsAppMessage(tournament: Tournament): string {
  return [
    'Hello THETOURNAX! I want information about this Free Fire tournament.',
    '',
    `Tournament Name: ${tournament.name}`,
    `Category: ${tournament.category}`,
    `Match Format: ${tournament.matchFormat}`,
    `Game Mode: ${tournament.gameMode}`,
    `Entry Fee: ${tournament.entryFee}`,
    `Prize Pool: ${tournament.prizePool}`,
    '',
    'Please share the tournament details and registration instructions.',
  ].join('\n');
}

export function buildTournamentWhatsAppUrl(tournament: Tournament): string {
  const message = buildTournamentWhatsAppMessage(tournament);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function buildSupportWhatsAppUrl(customTopic?: string): string {
  const message = customTopic
    ? [
        'Hello THETOURNAX!',
        '',
        `I want support regarding: ${customTopic}`,
        '',
        'Please share complete tournament details.',
      ].join('\n')
    : [
        'Hello THETOURNAX!',
        '',
        'I want to join a Free Fire tournament on THETOURNAX.',
        '',
        'Please share complete tournament details and registration instructions.',
      ].join('\n');

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
