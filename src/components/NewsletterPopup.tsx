import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, BookOpen, Palette, CalendarDays, Sprout } from 'lucide-react';

const DISMISSED_KEY = 'raffia-newsletter-popup-dismissed';
const SUBSCRIBED_KEY = 'raffia-newsletter-popup-subscribed';
const DISMISS_DAYS = 7;

const benefits = [
  { icon: BookOpen, title: 'Stories & culture', detail: 'Discover the heritage behind the movement.' },
  { icon: Palette, title: 'Makers & collections', detail: 'Meet artisans and explore new creations.' },
  { icon: Sprout, title: 'Programmes & opportunities', detail: 'Hear about ways to learn, create and grow.' },
  { icon: CalendarDays, title: 'Festival invitations', detail: 'Get important dates and event updates.' },
];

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
      const cooldown = DISMISS_DAYS * 24 * 60 * 60 * 1000;
      if (dismissedAt && Date.now() - dismissedAt < cooldown) return;
    } catch { /* Continue without persistence when storage is unavailable. */ }

    // Give visitors time to explore before inviting them to subscribe.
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
      setStatus('Please confirm that you would like to receive email updates.');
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
        setStatus(result?.error || 'We could not complete your subscription. Please try again.');
        return;
      }

      try {
        localStorage.setItem(SUBSCRIBED_KEY, '1');
        localStorage.removeItem(DISMISSED_KEY);
      } catch { /* Subscription is still successful if storage is unavailable. */ }

      setIsSuccess(true);
      setStatus('You’re on the list. Thank you for being part of the story.');
      setEmail('');
      setConsent(false);
      window.setTimeout(() => setIsOpen(false), 2200);
    } catch {
      setStatus('We could not complete your subscription. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#160F0C]/55 p-4 backdrop-blur-[3px]"
      onMouseDown={(event) => { if (event.target === event.currentTarget) closePopup(); }}
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="raffia-popup-title"
        aria-describedby="raffia-popup-description"
        className="relative w-full max-w-[540px] max-h-[calc(100dvh-2rem)] overflow-y-auto border border-[#D8C8B2] bg-[#F8F3EA] shadow-[0_24px_80px_rgba(22,15,12,0.28)]"
      >
        <div className="relative flex items-center justify-between gap-4 bg-[#2B1C15] px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center border border-[#D7B98B]/50 font-serif text-xl italic text-[#D7B98B]">R</span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F3EBDD]">RAFFIA LEGACY</p>
              <p className="mt-0.5 text-[9px] uppercase tracking-[0.18em] text-[#D7B98B]">Culture · Craft · Community</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closePopup}
            disabled={busy}
            aria-label="Close newsletter signup"
            className="grid h-10 w-10 shrink-0 place-items-center border border-[#F3EBDD]/20 text-[#F3EBDD] transition hover:border-[#D7B98B] hover:text-[#D7B98B] disabled:cursor-not-allowed disabled:opacity-50"
          ><X size={18} /></button>
          <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-20 bg-[#B65332]" />
        </div>

        <div className="px-6 py-7 sm:px-8 sm:py-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B65332]">THE RAFFIA LEGACY LETTER</p>
          <h2 id="raffia-popup-title" className="mt-3 max-w-[430px] font-serif text-[30px] leading-[1.13] text-[#241A14] sm:text-[36px]">
            Stay connected to the <span className="italic text-[#B65332]">raffia movement.</span>
          </h2>
          <p id="raffia-popup-description" className="mt-3 max-w-[440px] text-[13px] leading-6 text-[#655649] sm:text-sm">
            Get the stories, people and opportunities bringing raffia heritage into the future — delivered occasionally, not endlessly.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
            {benefits.map(({ icon: Icon, title, detail }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-[#D9C9B3] bg-[#F1E8DA] text-[#A34C30]">
                  <Icon size={15} strokeWidth={1.7} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold leading-5 text-[#30241C]">{title}</p>
                  <p className="text-[11px] leading-[1.5] text-[#76685A]">{detail}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={submit} className="mt-6">
            <label htmlFor="raffia-popup-email" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.15em] text-[#5F5043]">
              Your email address
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="raffia-popup-email"
                type="email"
                required
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(event) => setEmail(event.target.value.replace(/\s/g, ''))}
                placeholder="you@example.com"
                disabled={busy || isSuccess}
                className="h-12 min-w-0 flex-1 border border-[#CDBCA6] bg-white px-4 text-sm text-[#241A14] outline-none transition placeholder:text-[#9B8B79] focus:border-[#B65332] focus:ring-1 focus:ring-[#B65332] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={busy || isSuccess}
                className="flex h-12 shrink-0 items-center justify-between gap-5 bg-[#B65332] px-5 text-[10px] font-bold uppercase tracking-[0.13em] text-white transition hover:bg-[#914128] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{busy ? 'SENDING…' : isSuccess ? 'YOU’RE IN' : 'KEEP ME CONNECTED'}</span>
                <ArrowUpRight size={16} />
              </button>
            </div>

            <label className="mt-3 flex items-start gap-2.5 text-[11px] leading-[1.55] text-[#6F6154]">
              <input
                type="checkbox"
                required
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                disabled={busy || isSuccess}
                className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#B65332]"
              />
              <span>I agree to receive occasional email updates from Raffia Legacy. I can unsubscribe at any time.</span>
            </label>

            {status && (
              <p role="status" aria-live="polite" className={`mt-3 text-xs leading-5 ${isSuccess ? 'text-[#42613D]' : 'text-[#9A452D]'}`}>
                {status}
              </p>
            )}
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2D6C6] pt-4">
            <p className="text-[10px] leading-5 text-[#837565]">No spam. Only meaningful updates from Raffia Legacy.</p>
            <button
              type="button"
              onClick={closePopup}
              disabled={busy}
              className="text-[11px] font-medium text-[#796B5C] underline decoration-[#CDBCA6] underline-offset-4 transition hover:text-[#241A14] disabled:opacity-50"
            >Maybe later</button>
          </div>
        </div>
      </section>
    </div>
  );
};
