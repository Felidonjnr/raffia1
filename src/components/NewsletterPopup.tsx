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

  useEffect(() => {
    try {
      if (localStorage.getItem(SUBSCRIBED_KEY)) return;
      const dismissedAt = Number(localStorage.getItem(DISMISSED_KEY) || 0);
      const cooldown = DISMISS_DAYS * 24 * 60 * 60 * 1000;
      if (dismissedAt && Date.now() - dismissedAt < cooldown) return;
    } catch { /* Continue without persistence when storage is unavailable. */ }

    const timer = window.setTimeout(() => setIsOpen(true), 12000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePopup();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const closePopup = () => {
    try { localStorage.setItem(DISMISSED_KEY, String(Date.now())); } catch { /* Ignore storage errors. */ }
    setIsOpen(false);
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!consent) { setStatus('Please confirm your consent to receive email updates.'); return; }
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
      setStatus('You’re on the list. Thank you for joining us.');
      setEmail('');
      setConsent(false);
      window.setTimeout(() => setIsOpen(false), 1800);
    } catch {
      setStatus('We could not complete your subscription. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#160F0C]/75 p-4 backdrop-blur-sm"
      onMouseDown={(event) => { if (event.target === event.currentTarget) closePopup(); }}
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="raffia-popup-title"
        className="relative grid w-full max-w-[900px] overflow-hidden bg-[#F3EBDD] shadow-2xl md:min-h-[510px] md:grid-cols-[0.92fr_1.08fr]"
      >
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close newsletter signup"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-[#241A14]/15 bg-[#F3EBDD]/90 text-[#241A14] transition hover:bg-white"
        ><X size={18} /></button>

        <div className="relative flex min-h-[220px] flex-col justify-between overflow-hidden bg-[#2B1C15] p-7 text-[#F3EBDD] sm:p-10 md:min-h-full">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#D7B98B]/20" />
          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#D7B98B]/20" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-[#D7B98B]/20" />
          <div className="relative">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#D7B98B]">RAFFIA LEGACY PROJECT</p>
            <div className="mt-10 hidden h-px w-16 bg-[#B65332] md:block" />
            <p className="mt-5 text-sm leading-7 text-[#F3EBDD]/70">A living story of heritage, creativity and possibility.</p>
          </div>
          <div className="relative mt-8">
            <p className="font-serif text-4xl leading-[1.08] sm:text-5xl">Keep the<br /><span className="italic text-[#D7B98B]">story alive.</span></p>
            <p className="mt-5 max-w-xs text-xs leading-6 text-[#F3EBDD]/60">Discover the people, ideas and opportunities shaping the future of raffia.</p>
          </div>
          <div className="relative mt-8 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7B98B]">
            <span className="h-px w-7 bg-[#B65332]" /> CULTURE · CRAFT · COMMUNITY
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 md:px-14">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B65332]">THE RAFFIA LEGACY LETTER</p>
          <h2 id="raffia-popup-title" className="mt-4 max-w-md font-serif text-3xl leading-tight text-[#241A14] sm:text-[42px]">A little more of what matters.</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#6E5C4E]">Get occasional notes on raffia culture, makers, new collections, programmes and the festival. Thoughtful updates, straight to your inbox.</p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="raffia-popup-email" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#6E5C4E]">Your email address</label>
              <input
                id="raffia-popup-email"
                type="email"
                required
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(event) => setEmail(event.target.value.replace(/\s/g, ''))}
                placeholder="name@example.com"
                className="h-14 w-full border border-[#CFC1AE] bg-white/70 px-4 text-sm text-[#241A14] outline-none transition placeholder:text-[#9A8B7B] focus:border-[#B65332] focus:ring-1 focus:ring-[#B65332]"
              />
            </div>
            <label className="flex items-start gap-3 text-xs leading-5 text-[#6E5C4E]">
              <input type="checkbox" required checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 accent-[#B65332]" />
              <span>I agree to receive occasional email updates from Raffia Legacy. I can unsubscribe at any time.</span>
            </label>
            <button type="submit" disabled={busy} className="flex h-14 w-full items-center justify-between bg-[#B65332] px-5 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#934127] disabled:cursor-not-allowed disabled:opacity-60">
              <span>{busy ? 'SUBMITTING…' : 'JOIN THE LETTER'}</span><ArrowUpRight size={17} />
            </button>
            {status && <p role="status" aria-live="polite" className="text-xs leading-5 text-[#8B432B]">{status}</p>}
          </form>
          <button type="button" onClick={closePopup} className="mt-6 self-start text-xs text-[#8A7B6B] underline decoration-[#CFC1AE] underline-offset-4 transition hover:text-[#241A14]">Maybe later</button>
          <p className="mt-7 text-[10px] leading-5 text-[#9A8B7B]">We respect your inbox. No spam, just occasional updates from the project.</p>
        </div>
      </section>
    </div>
  );
};
