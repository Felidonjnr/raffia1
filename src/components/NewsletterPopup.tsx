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
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) closePopup();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, busy]);

  const closePopup = () => {
    if (busy) return;
    try { localStorage.setItem(DISMISSED_KEY, String(Date.now())); } catch { /* Ignore storage errors. */ }
    setIsOpen(false);
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!consent) {
      setStatus('Please confirm consent.');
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
        setStatus(result?.error || 'Could not subscribe. Please try again.');
        return;
      }

      try {
        localStorage.setItem(SUBSCRIBED_KEY, '1');
        localStorage.removeItem(DISMISSED_KEY);
      } catch { /* Subscription remains successful. */ }

      setIsSuccess(true);
      setStatus('You’re subscribed. Thank you!');
      setEmail('');
      setConsent(false);
      window.setTimeout(() => setIsOpen(false), 2000);
    } catch {
      setStatus('Could not subscribe. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (!isOpen) return null;

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="raffia-popup-title"
      className="fixed bottom-4 right-4 z-[120] w-[calc(100%-2rem)] max-w-[340px] border border-[#D8C8B2] bg-[#F8F3EA] p-4 shadow-[0_12px_40px_rgba(22,15,12,0.18)] sm:bottom-6 sm:right-6"
    >
      <button
        type="button"
        onClick={closePopup}
        disabled={busy}
        aria-label="Close newsletter signup"
        className="absolute right-3 top-3 grid h-7 w-7 place-items-center text-[#796B5C] hover:text-[#B65332] disabled:opacity-50"
      ><X size={15} /></button>

      <h2 id="raffia-popup-title" className="pr-8 text-sm font-semibold text-[#2B1C15]">
        Get Raffia updates
      </h2>
      <p className="mt-1 text-[11px] text-[#76685A]">
        Stories, makers and festival news.
      </p>

      <form onSubmit={submit} className="mt-3">
        <div className="flex gap-2">
          <input
            type="email"
            required
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            aria-label="Email address"
            value={email}
            onChange={(event) => setEmail(event.target.value.replace(/\s/g, ''))}
            placeholder="Email address"
            disabled={busy || isSuccess}
            className="h-10 min-w-0 flex-1 border border-[#CDBCA6] bg-white px-3 text-xs text-[#241A14] outline-none placeholder:text-[#9B8B79] focus:border-[#B65332] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={busy || isSuccess}
            aria-label="Subscribe"
            className="grid h-10 w-11 shrink-0 place-items-center bg-[#B65332] text-white transition hover:bg-[#914128] disabled:opacity-60"
          >
            {busy ? <span className="text-[9px]">…</span> : isSuccess ? '✓' : <ArrowUpRight size={16} />}
          </button>
        </div>

        <label className="mt-2 flex items-center gap-2 text-[10px] text-[#786A5C]">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            disabled={busy || isSuccess}
            className="h-3 w-3 shrink-0 accent-[#B65332]"
          />
          <span>I agree to receive email updates.</span>
        </label>

        {status && (
          <p role="status" aria-live="polite" className={`mt-2 text-[11px] ${isSuccess ? 'text-[#42613D]' : 'text-[#9A452D]'}`}>
            {status}
          </p>
        )}
      </form>
    </section>
  );
};
