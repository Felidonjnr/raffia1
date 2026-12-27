import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

const DISMISSED_KEY = 'raffia-newsletter-popup-dismissed';
const SUBSCRIBED_KEY = 'raffia-newsletter-popup-subscribed';
const DISMISS_DAYS = 7;

export const NewsletterPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(SUBSCRIBED_KEY)) return;
      const dismissedAt = Number(localStorage.getItem(DISMISSED_KEY) || 0);
      if (dismissedAt && Date.now() - dismissedAt < DISMISS_DAYS * 86400000) return;
    } catch { /* Storage may be unavailable. */ }

    const timer = window.setTimeout(() => setIsOpen(true), 18000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) closePopup();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, busy]);

  const closePopup = () => {
    if (busy) return;
    try { localStorage.setItem(DISMISSED_KEY, String(Date.now())); } catch { /* Ignore storage errors. */ }
    setIsOpen(false);
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!consent) {
      setStatus('Please confirm your consent to receive updates.');
      return;
    }

    setBusy(true);
    setStatus('');
    try {
      const response = await fetch('/api/newsletter-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), consent: true, source: 'website-popup' }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result?.ok) {
        setStatus(result?.error || 'Subscription failed. Please try again.');
        return;
      }

      try {
        localStorage.setItem(SUBSCRIBED_KEY, '1');
        localStorage.removeItem(DISMISSED_KEY);
      } catch { /* Subscription remains successful. */ }

      setIsSuccess(true);
      setStatus('Thank you. You’re on the list.');
      setEmail('');
      setConsent(false);
      window.setTimeout(() => setIsOpen(false), 2000);
    } catch {
      setStatus('Subscription failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#160F0C]/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => { if (event.target === event.currentTarget) closePopup(); }}
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="raffia-popup-title"
        aria-describedby="raffia-popup-description"
        className="relative w-full max-w-[420px] border border-[#D8C8B2] bg-[#F8F3EA] px-6 py-7 shadow-[0_20px_60px_rgba(22,15,12,0.24)] sm:px-8"
      >
        <button
          type="button"
          onClick={closePopup}
          disabled={busy}
          aria-label="Close newsletter signup"
          className="absolute right-4 top-4 grid h-8 w-8 place-items-center text-[#6F6154] transition hover:text-[#B65332] disabled:opacity-50"
        ><X size={17} /></button>

        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B65332]">RAFFIA LEGACY</p>
        <h2 id="raffia-popup-title" className="mt-3 pr-5 font-serif text-[30px] leading-tight text-[#241A14]">
          A story worth following.
        </h2>
        <p id="raffia-popup-description" className="mt-2 text-[13px] leading-6 text-[#6F6154]">
          Raffia culture, inspiring makers and upcoming events — straight to your inbox.
        </p>

        <form onSubmit={submit} className="mt-5 space-y-3">
          <input
            id="raffia-popup-email"
            type="email"
            required
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            aria-label="Your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value.replace(/\s/g, ''))}
            placeholder="Your email address"
            disabled={busy || isSuccess}
            className="h-12 w-full border border-[#CDBCA6] bg-white px-4 text-sm text-[#241A14] outline-none placeholder:text-[#9B8B79] focus:border-[#B65332] focus:ring-1 focus:ring-[#B65332] disabled:opacity-60"
          />

          <button
            type="submit"
            disabled={busy || isSuccess}
            className="flex h-12 w-full items-center justify-between bg-[#B65332] px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#914128] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{busy ? 'SUBSCRIBING…' : isSuccess ? 'SUBSCRIBED' : 'SUBSCRIBE'}</span>
            <ArrowUpRight size={16} />
          </button>

          <label className="flex items-start gap-2 text-[10px] leading-5 text-[#786A5C]">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              disabled={busy || isSuccess}
              className="mt-1 h-3 w-3 shrink-0 accent-[#B65332]"
            />
            <span>Send me occasional updates. I can unsubscribe anytime.</span>
          </label>

          {status && (
            <p role="status" aria-live="polite" className={`text-xs ${isSuccess ? 'text-[#42613D]' : 'text-[#9A452D]'}`}>
              {status}
            </p>
          )}
        </form>
      </section>
    </div>
  );
};
