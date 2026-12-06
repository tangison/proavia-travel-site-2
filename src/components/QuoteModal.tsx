'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Check, CheckCircle2, Copy, Mail, MessageCircle, X } from 'lucide-react';
import {
  buildInquiryDispatch,
  triggerExternalRedirect,
  type DispatchChannel,
  type PreparedDispatch,
} from '../lib/inquiryDispatch';
import { useAccessibleModal } from '../lib/useAccessibleModal';
import { BTN } from '../styles/tokens';

interface QuoteModalProps {
  isOpen: boolean;
  initialSubject: string;
  initialNotes: string;
  onClose: () => void;
}

export function QuoteModal({
  isOpen,
  initialSubject,
  initialNotes,
  onClose,
}: QuoteModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [travellers, setTravellers] = useState('2');
  const [arrivalDate, setArrivalDate] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [notes, setNotes] = useState(initialNotes);
  const [preferredChannel, setPreferredChannel] = useState<DispatchChannel>('whatsapp');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dispatch, setDispatch] = useState<PreparedDispatch | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  useAccessibleModal(isOpen, dialogRef, onClose, closeBtnRef);

  useEffect(() => {
    if (isOpen) {
      setSubject(initialSubject || 'Custom Namibia Travel Quote');
      setNotes(initialNotes || '');
      setErrorMsg(null);
      setDispatch(null);
      setCopied(false);
    }
  }, [isOpen, initialSubject, initialNotes]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please provide your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);
    try {
      const refCode = `PV-${Math.floor(100000 + Math.random() * 900000)}`;
      const prepared = buildInquiryDispatch({
        reference: refCode,
        name,
        email,
        topic: subject || 'Custom Namibia Travel Quote',
        arrivalDate,
        travellers,
        notes,
      });
      setDispatch(prepared);

      if (preferredChannel === 'whatsapp') {
        triggerExternalRedirect(prepared.whatsappUrl, true);
      } else {
        triggerExternalRedirect(prepared.mailtoUrl, false);
      }
    } catch {
      setErrorMsg('Unable to prepare your quote right now. Please email bookings@proaviainc.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!dispatch) return;
    try {
      await navigator.clipboard.writeText(dispatch.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        data-lenis-prevent
        tabIndex={-1}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto overscroll-contain bg-[var(--pa-paper)] text-[var(--pa-ink)] rounded-2xl md:rounded-[28px] border border-[var(--pa-border)] shadow-2xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--pa-border)]">
          <div>
            <p className="text-xs font-semibold text-[var(--pa-gold-accessible)]">
              ProAvia travel concierge
            </p>
            <h2
              id="quote-modal-heading"
              className="mt-1 font-display text-3xl font-semibold text-[var(--pa-navy)]"
            >
              Request a quote
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close quote modal"
            onClick={onClose}
            className="w-11 h-11 rounded-full hover:bg-[var(--pa-navy)]/8 flex items-center justify-center text-[var(--pa-ink-muted)] hover:text-[var(--pa-navy)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {dispatch ? (
          <div className="py-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-700" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-[var(--pa-navy)]">
              Quote ready, reference {dispatch.reference}
            </h3>
            <p className="mt-2 text-sm text-[var(--pa-ink-muted)] leading-relaxed">
              Your enquiry for <strong className="text-[var(--pa-navy)]">{subject}</strong> was prepared and directed to{' '}
              {preferredChannel === 'whatsapp' ? 'WhatsApp' : 'your email app'}. Use either direct channel below to send or follow up immediately.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={dispatch.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN.primary} min-h-[44px] px-5 py-2.5 text-sm`}
              >
                <MessageCircle className="w-4 h-4 text-[var(--pa-champagne)]" />
                <span>Send on WhatsApp</span>
              </a>
              <a
                href={dispatch.mailtoUrl}
                className={`${BTN.outlineNavy} min-h-[44px] px-5 py-2.5 text-sm`}
              >
                <Mail className="w-4 h-4" />
                <span>Send via Email</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className={`${BTN.outlineLight} min-h-[44px] px-4 py-2.5 text-sm`}
              >
                {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied' : 'Copy summary'}</span>
              </button>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--pa-border)] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setDispatch(null)}
                className="text-xs font-semibold text-[var(--pa-gold-accessible)] hover:underline underline-offset-4 min-h-[44px]"
              >
                Edit details
              </button>
              <button
                type="button"
                onClick={onClose}
                className={`${BTN.outlineLight} min-h-[44px] px-6 py-2.5 text-sm`}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="qm-subject" className="block text-xs font-medium text-[var(--pa-ink-muted)] mb-1">
                Enquiry topic
              </label>
              <input
                id="qm-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-white border border-[var(--pa-border-strong)] rounded-xl px-4 py-2.5 text-sm text-[var(--pa-ink)] focus-visible:outline-2 focus-visible:outline-[var(--pa-navy)]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="qm-name" className="block text-xs font-medium text-[var(--pa-ink-muted)] mb-1">
                  Full name *
                </label>
                <input
                  id="qm-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-white border border-[var(--pa-border-strong)] rounded-xl px-4 py-2.5 text-sm text-[var(--pa-ink)] placeholder:text-[var(--pa-ink-muted)] focus-visible:outline-2 focus-visible:outline-[var(--pa-navy)]"
                />
              </div>
              <div>
                <label htmlFor="qm-email" className="block text-xs font-medium text-[var(--pa-ink-muted)] mb-1">
                  Email address *
                </label>
                <input
                  id="qm-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-white border border-[var(--pa-border-strong)] rounded-xl px-4 py-2.5 text-sm text-[var(--pa-ink)] placeholder:text-[var(--pa-ink-muted)] focus-visible:outline-2 focus-visible:outline-[var(--pa-navy)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="qm-date" className="block text-xs font-medium text-[var(--pa-ink-muted)] mb-1">
                  Preferred date
                </label>
                <input
                  id="qm-date"
                  type="date"
                  value={arrivalDate}
                  onChange={(e) => setArrivalDate(e.target.value)}
                  className="w-full bg-white border border-[var(--pa-border-strong)] rounded-xl px-4 py-2.5 text-sm text-[var(--pa-ink)] focus-visible:outline-2 focus-visible:outline-[var(--pa-navy)]"
                />
              </div>
              <div>
                <label htmlFor="qm-travellers" className="block text-xs font-medium text-[var(--pa-ink-muted)] mb-1">
                  Travellers
                </label>
                <input
                  id="qm-travellers"
                  type="number"
                  min={1}
                  max={50}
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="w-full bg-white border border-[var(--pa-border-strong)] rounded-xl px-4 py-2.5 text-sm text-[var(--pa-ink)] font-mono-num focus-visible:outline-2 focus-visible:outline-[var(--pa-navy)]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="qm-notes" className="block text-xs font-medium text-[var(--pa-ink-muted)] mb-1">
                Itinerary notes
              </label>
              <textarea
                id="qm-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your pickup town, preferred accommodation level, or questions..."
                className="w-full bg-white border border-[var(--pa-border-strong)] rounded-xl px-4 py-2.5 text-sm text-[var(--pa-ink)] placeholder:text-[var(--pa-ink-muted)] focus-visible:outline-2 focus-visible:outline-[var(--pa-navy)]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[var(--pa-ink-muted)] mb-2">
                Redirect immediately on submit
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={preferredChannel === 'whatsapp'}
                  onClick={() => setPreferredChannel('whatsapp')}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                    preferredChannel === 'whatsapp'
                      ? 'bg-[var(--pa-navy)] text-white'
                      : 'bg-[var(--pa-sand)] text-[var(--pa-ink)] hover:bg-white'
                  }`}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp first</span>
                </button>
                <button
                  type="button"
                  aria-pressed={preferredChannel === 'email'}
                  onClick={() => setPreferredChannel('email')}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                    preferredChannel === 'email'
                      ? 'bg-[var(--pa-navy)] text-white'
                      : 'bg-[var(--pa-sand)] text-[var(--pa-ink)] hover:bg-white'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email first</span>
                </button>
              </div>
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {errorMsg}
              </p>
            )}

            <p className="text-[11px] text-[var(--pa-ink-muted)] leading-relaxed">
              No payment is taken online. By submitting you agree to our{' '}
              <Link href="/privacy/" onClick={onClose} className="underline underline-offset-2 text-[var(--pa-navy)]">
                Privacy Policy
              </Link>
              ,{' '}
              <Link href="/terms/" onClick={onClose} className="underline underline-offset-2 text-[var(--pa-navy)]">
                Terms
              </Link>
              , and{' '}
              <Link href="/refund-policy/" onClick={onClose} className="underline underline-offset-2 text-[var(--pa-navy)]">
                Refund Policy
              </Link>
              .
            </p>
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className={`${BTN.outlineLight} min-h-[44px] px-5 py-2.5 text-sm`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`${BTN.primary} min-h-[44px] px-6 py-2.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {isSubmitting
                  ? 'Preparing...'
                  : preferredChannel === 'whatsapp'
                    ? 'Send to WhatsApp & Email'
                    : 'Open Email & WhatsApp'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
