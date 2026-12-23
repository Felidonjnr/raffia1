import React, { useState } from 'react';
import { ViewRoute } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { BrushStrokeUnderline } from './RaffiaLogo';

interface FooterProps { onNavigate: (route: ViewRoute) => void; }

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState('');
  const [newsletterBusy, setNewsletterBusy] = useState(false);

  const submitNewsletter = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterConsent) { setNewsletterStatus('Please confirm that you want to receive email updates.'); return; }
    setNewsletterBusy(true);
    setNewsletterStatus('');
    try {
      const response = await fetch('/api/newsletter-subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail.trim(), consent: true, source: 'website-footer' }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result?.ok) { setNewsletterStatus(result?.error || 'We could not complete your subscription right now. Please try again shortly.'); return; }
      setNewsletterEmail(''); setNewsletterConsent(false); setNewsletterStatus('Thank you. You are on the Raffia Legacy updates list.');
    } catch { setNewsletterStatus('We could not complete your subscription right now. Please try again shortly.'); }
    finally { setNewsletterBusy(false); }
  };

  const columns: { title: string; links: { label: string; route: ViewRoute }[] }[] = [
    { title: 'THE PROJECT', links: [
      { label: 'About the Project', route: { type: 'project', section: 'about' } },
      { label: 'Our Vision', route: { type: 'project', section: 'vision' } },
      { label: 'Our Programmes', route: { type: 'project', section: 'programmes' } },
      { label: 'Why This Matters', route: { type: 'project', section: 'impact' } },
    ] },
    { title: 'DISCOVER', links: [
      { label: 'Raffia Knowledge Hub', route: { type: 'raffia' } },
      { label: 'News & Journal', route: { type: 'journal' } },
      { label: 'People & Makers', route: { type: 'makers' } },
    ] },
    { title: 'MARKETPLACE', links: [
      { label: 'Shop All Products', route: { type: 'marketplace' } },
      { label: 'Meet the Makers', route: { type: 'makers' } },
    ] },
    { title: 'THE FESTIVAL', links: [
      { label: 'Festival Overview', route: { type: 'festival' } },
      { label: 'Tickets & Registration', route: { type: 'festival' } },
    ] },
    { title: 'GET INVOLVED', links: [
      { label: 'Become a Partner', route: { type: 'get_involved', section: 'partner' } },
      { label: 'Sponsor the Project', route: { type: 'get_involved', section: 'sponsor' } },
      { label: 'Become a Maker', route: { type: 'get_involved', section: 'maker' } },
      { label: 'Volunteer', route: { type: 'get_involved', section: 'volunteer' } },
    ] },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-statement"><div className="footer-brandmark-lockup">
        <button className="brandmark footer-brandmark" onClick={() => onNavigate({ type: 'home' })} aria-label="Raffia Legacy Project Home">
          <div className="footer-brandmark-words"><span className="brandmark-raffia text-white">Raffia</span><b className="brandmark-legacy text-[#E59C6D]">LEGACY</b><span className="brandmark-project text-white/70">PROJECT</span></div>
          <BrushStrokeUnderline className="footer-brush" color="#E59C6D" />
        </button>
        <p className="footer-brand-tagline">A living platform connecting raffia heritage with creativity, enterprise and opportunity.</p>
      </div></div>
      <section className="px-6 sm:px-12 py-14 border-y border-white/10 bg-[#1B130F] dark-section">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 items-center">
          <div><p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8A978] mb-3">THE RAFFIA LEGACY LETTER</p><h2 className="text-3xl sm:text-4xl font-black text-white">Stories, culture & opportunities.</h2><p className="mt-3 text-sm text-white/65 max-w-xl">Receive occasional updates about the project, makers, programmes and festival.</p></div>
          <form onSubmit={submitNewsletter} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="sr-only" htmlFor="raffia-newsletter-email">Email address</label>
              <input id="raffia-newsletter-email" type="email" required autoComplete="email" autoCapitalize="none" spellCheck={false} value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value.replace(/\s/g, ''))} placeholder="Your email address" className="min-h-12 flex-1 px-4 bg-white text-[#241A14] text-sm outline-none focus:ring-2 focus:ring-[#C8A978]" />
              <button type="submit" disabled={newsletterBusy} className="min-h-12 px-6 bg-[#B65332] text-white text-xs font-bold tracking-widest hover:bg-[#D16D48] disabled:opacity-60">{newsletterBusy ? 'JOINING…' : 'SUBSCRIBE'}</button>
            </div>
            <label className="flex items-start gap-3 text-xs leading-relaxed text-white/60"><input type="checkbox" required checked={newsletterConsent} onChange={(event) => setNewsletterConsent(event.target.checked)} className="mt-0.5 accent-[#B65332]" /><span>I agree to receive occasional email updates from Raffia Legacy. I can unsubscribe at any time.</span></label>
            {newsletterStatus && <p role="status" aria-live="polite" className="text-xs text-[#E9C99A]">{newsletterStatus}</p>}
          </form>
        </div>
      </section>
      <div className="footer-links">
        {columns.map((column) => <div key={column.title}><h3>{column.title}</h3>{column.links.map((link) => <button key={link.label} onClick={() => onNavigate(link.route)}>{link.label}</button>)}</div>)}
      </div>
      <div className="footer-bottom flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs text-white/60"><span>© {new Date().getFullYear()} Raffia Legacy Project · Dance Ville</span></div>
        <div className="flex flex-wrap items-center gap-5 text-xs">
          <a href="/privacy-policy.html" className="text-white/60 hover:text-white underline-offset-4 hover:underline">Privacy Policy</a>
          <a href="/terms-of-service.html" className="text-white/60 hover:text-white underline-offset-4 hover:underline">Terms of Service</a>
          <button onClick={() => onNavigate({ type: 'marketplace' })}>Shop Marketplace <ArrowUpRight size={14}/></button>
        </div>
      </div>
    </footer>
  );
};
