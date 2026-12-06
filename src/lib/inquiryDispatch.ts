import { PROAVIA_CONTACT } from '../data/proaviaData';

export type DispatchChannel = 'whatsapp' | 'email';

export interface InquiryPayload {
  reference: string;
  name?: string;
  email?: string;
  phone?: string;
  topic: string;
  arrivalDate?: string;
  travellers?: string | number;
  notes?: string;
}

export interface PreparedDispatch {
  reference: string;
  summaryText: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

export function buildInquiryDispatch(payload: InquiryPayload): PreparedDispatch {
  const lines: string[] = [
    `Reference: ${payload.reference}`,
    `Topic: ${payload.topic}`,
  ];

  if (payload.name?.trim()) lines.push(`Name: ${payload.name.trim()}`);
  if (payload.email?.trim()) lines.push(`Email: ${payload.email.trim()}`);
  if (payload.phone?.trim()) lines.push(`Phone / WhatsApp: ${payload.phone.trim()}`);
  if (payload.travellers !== undefined && String(payload.travellers).trim() !== '') {
    lines.push(`Travellers: ${payload.travellers}`);
  }
  lines.push(
    payload.arrivalDate?.trim()
      ? `Arrival date: ${payload.arrivalDate.trim()}`
      : 'Arrival date: Flexible'
  );
  if (payload.notes?.trim()) {
    lines.push('');
    lines.push('Details:');
    lines.push(payload.notes.trim());
  }

  const summaryText = lines.join('\n');

  const whatsappBody = `Hello ProAvia Travel & Tours,\n\n${summaryText}`;
  const whatsappUrl = `${PROAVIA_CONTACT.whatsappHref}?text=${encodeURIComponent(whatsappBody)}`;

  const emailSubject = `[${payload.reference}] ${payload.topic}`;
  const emailBody = `Hello ProAvia Travel & Tours team,\n\nPlease find my Namibia travel enquiry below:\n\n${summaryText}\n\nThank you.`;
  const mailtoUrl = `mailto:${PROAVIA_CONTACT.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  return {
    reference: payload.reference,
    summaryText,
    whatsappUrl,
    mailtoUrl,
  };
}

export function triggerExternalRedirect(url: string, newTab: boolean) {
  if (typeof document === 'undefined') return;
  const link = document.createElement('a');
  link.href = url;
  if (newTab) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
