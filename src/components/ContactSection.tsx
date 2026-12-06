'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Check, CheckCircle2, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PROAVIA_CONTACT } from '../data/proaviaData';
import {
  buildInquiryDispatch,
  triggerExternalRedirect,
  type DispatchChannel,
  type PreparedDispatch,
} from '../lib/inquiryDispatch';
import { BTN } from '../styles/tokens';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Tours & Expeditions');
  const [arrivalDate, setArrivalDate] = useState('');
  const [message, setMessage] = useState('');
  const [preferredChannel, setPreferredChannel] = useState<DispatchChannel>('whatsapp');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dispatch, setDispatch] = useState<PreparedDispatch | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address so our team can reply.');
      return;
    }
    if (!message.trim()) {
      setErrorMsg('Please share a brief note about your travel dates, routes, or group size.');
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);
    try {
      const refCode = `PA-${Math.floor(100000 + Math.random() * 900000)}`;
      const prepared = buildInquiryDispatch({
        reference: refCode,
        name: trimmedName,
        email: trimmedEmail,
        phone,
        topic,
        arrivalDate,
        notes: message,
      });
      setDispatch(prepared);

      if (preferredChannel === 'whatsapp') {
        triggerExternalRedirect(prepared.whatsappUrl, true);
      } else {
        triggerExternalRedirect(prepared.mailtoUrl, false);
      }
    } catch {
      setErrorMsg('Unable to prepare your enquiry right now. Please email bookings@proaviainc.com directly.');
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
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--pa-obsidian)] text-white py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Channels & Offices */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[var(--pa-champagne)] mb-3">
              Direct travel desk
            </p>
            <h2
              id="contact-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold text-white text-balance"
            >
              Ready to visit Namibia? Let's confirm your dates.
            </h2>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              Tell us where you are landing and what you want to book. Our team checks live availability and sends written pricing before payment.
            </p>

            <div className="mt-8 space-y-5 pt-8 border-t border-white/15">
              <a
                href={PROAVIA_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 text-white/90 hover:text-white transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-5 h-5 text-[var(--pa-champagne)] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-sm font-semibold text-white">WhatsApp travel desk</span>
                  <span className="block text-sm font-mono-num text-white/75">
                    {PROAVIA_CONTACT.whatsappDisplay}
                  </span>
                </div>
              </a>

              <a
                href={PROAVIA_CONTACT.phoneHref}
                className="flex items-start gap-3.5 text-white/90 hover:text-white transition-colors min-h-[44px]"
              >
                <Phone className="w-5 h-5 text-[var(--pa-champagne)] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-sm font-semibold text-white">Call our office</span>
                  <span className="block text-sm font-mono-num text-white/75">
                    {PROAVIA_CONTACT.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${PROAVIA_CONTACT.email}`}
                className="flex items-start gap-3.5 text-white/90 hover:text-white transition-colors min-h-[44px]"
              >
                <Mail className="w-5 h-5 text-[var(--pa-champagne)] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-sm font-semibold text-white">Email bookings</span>
                  <span className="block text-sm text-white/75">{PROAVIA_CONTACT.email}</span>
                </div>
              </a>

              <div className="flex items-start gap-3.5 text-white/80">
                <MapPin className="w-5 h-5 text-[var(--pa-champagne)] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-sm font-semibold text-white">Head office &amp; nationwide coverage</span>
                  <span className="block text-sm text-white/75">
                    {PROAVIA_CONTACT.streetAddress}
                  </span>
                  <span className="block text-sm text-white/75">
                    {PROAVIA_CONTACT.secondaryHub}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Frosted Glass Lead Capture Form */}
          <div className="lg:col-span-7 bg-[var(--pa-navy-brand)]/45 backdrop-blur-xl rounded-2xl md:rounded-[28px] p-6 md:p-8 shadow-[0_20px_50px_rgba(4,17,29,0.45)]">
            {dispatch ? (
              <div className="py-8">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                <h3 className="mt-4 font-display text-3xl font-semibold text-white">
                  Enquiry prepared, reference {dispatch.reference}
                </h3>
                <p className="mt-3 text-sm md:text-base text-white/85 leading-relaxed max-w-xl">
                  Thank you, {name}. Your request for <strong className="text-white">{topic}</strong> is formatted for both WhatsApp and {PROAVIA_CONTACT.email}. Confirm or send via your preferred channel below.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={dispatch.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${BTN.gold} min-h-[44px] px-6 py-3 text-sm`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open WhatsApp dispatch</span>
                  </a>
                  <a
                    href={dispatch.mailtoUrl}
                    className={`${BTN.ivory} min-h-[44px] px-6 py-3 text-sm`}
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open Email dispatch</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`${BTN.outlineDark} min-h-[44px] px-5 py-3 text-sm`}
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied' : 'Copy summary'}</span>
                  </button>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15">
                  <button
                    type="button"
                    onClick={() => {
                      setDispatch(null);
                      setMessage('');
                    }}
                    className={`${BTN.outlineDark} min-h-[44px] px-6 py-2.5 text-sm`}
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-white/85 mb-1.5">
                      Full name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Johanna Shikongo"
                      className="w-full bg-[var(--pa-navy-deep)] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/60 focus-visible:outline-2 focus-visible:outline-[var(--pa-champagne)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-white/85 mb-1.5">
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-[var(--pa-navy-deep)] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/60 focus-visible:outline-2 focus-visible:outline-[var(--pa-champagne)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-white/85 mb-1.5">
                      Phone or WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+264 ..."
                      className="w-full bg-[var(--pa-navy-deep)] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/60 focus-visible:outline-2 focus-visible:outline-[var(--pa-champagne)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-medium text-white/85 mb-1.5">
                      Service needed
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full bg-[var(--pa-navy-deep)] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white focus-visible:outline-2 focus-visible:outline-[var(--pa-champagne)]"
                    >
                      <option value="Etosha & Multi-Day Safaris">Etosha &amp; multi-day safaris</option>
                      <option value="Tours & Expeditions">Tours and expeditions</option>
                      <option value="VIP & Executive Transport">VIP &amp; executive transport</option>
                      <option value="Staff, Crew & Corporate Shuttles">Staff, crew &amp; corporate shuttles</option>
                      <option value="4x4 Car Hire">Unbranded 4x4 car hire</option>
                      <option value="Airport & Airstrip Transfers">Nationwide airport &amp; airstrip transfers</option>
                      <option value="Accommodation">Lodges &amp; accommodation stays</option>
                      <option value="Flights & Visa Assistance">Flights and visa assistance</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-date" className="block text-xs font-medium text-white/85 mb-1.5">
                      Arrival date
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      value={arrivalDate}
                      onChange={(e) => setArrivalDate(e.target.value)}
                      className="w-full bg-[var(--pa-navy-deep)] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white focus-visible:outline-2 focus-visible:outline-[var(--pa-champagne)]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-white/85 mb-1.5">
                    Trip details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your Namibian destinations (Etosha, Sossusvlei, Windhoek, coast, or nationwide), passenger or staff count, pickup airport/airstrip, and vehicle needs..."
                    className="w-full bg-[var(--pa-navy-deep)] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/60 focus-visible:outline-2 focus-visible:outline-[var(--pa-champagne)]"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-white/85 mb-2">
                    Redirect immediately on submit
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      aria-pressed={preferredChannel === 'whatsapp'}
                      onClick={() => setPreferredChannel('whatsapp')}
                      className={`min-h-[44px] px-5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
                        preferredChannel === 'whatsapp'
                          ? 'bg-[var(--pa-champagne)] text-[var(--pa-navy)]'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp first</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={preferredChannel === 'email'}
                      onClick={() => setPreferredChannel('email')}
                      className={`min-h-[44px] px-5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
                        preferredChannel === 'email'
                          ? 'bg-[var(--pa-champagne)] text-[var(--pa-navy)]'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email first</span>
                    </button>
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-red-300">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-white/75 leading-relaxed">
                    No payment is required now. Quotes are confirmed in writing first. Subject to our{' '}
                    <Link href="/privacy/" className="underline underline-offset-2 text-[var(--pa-champagne)] hover:text-white">
                      Privacy Policy
                    </Link>
                    ,{' '}
                    <Link href="/terms/" className="underline underline-offset-2 text-[var(--pa-champagne)] hover:text-white">
                      Terms
                    </Link>
                    , and{' '}
                    <Link href="/refund-policy/" className="underline underline-offset-2 text-[var(--pa-champagne)] hover:text-white">
                      Cancellation Policy
                    </Link>
                    .
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`${BTN.gold} min-h-[48px] px-7 py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed`}
                  >
                    {isSubmitting
                      ? 'Preparing enquiry...'
                      : preferredChannel === 'whatsapp'
                        ? 'Send to WhatsApp & Email'
                        : 'Send via Email & WhatsApp'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
