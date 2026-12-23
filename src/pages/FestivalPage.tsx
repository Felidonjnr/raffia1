import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ViewRoute } from '../types';
import { FESTIVAL_EXPERIENCES } from '../data/legacyData';
import { ArrowLeft, Sparkles, MapPin, ChevronDown, Maximize2 } from 'lucide-react';
import { ImageLightbox, LightboxImage } from '../components/ImageLightbox';
import { supabase } from '../lib/supabase';

interface FestivalPageProps {
  onNavigate: (route: ViewRoute) => void;
}

const EXPERIENCE_IMAGES: Record<string, string> = {
  '01': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Raffia_Basket_Making.jpg/1280px-Raffia_Basket_Making.jpg',
  '02': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Kongo_Basket.jpg/1280px-Kongo_Basket.jpg',
  '03': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Raffia_Basket_Making.jpg/1280px-Raffia_Basket_Making.jpg',
  '04': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Kongo_Basket.jpg/1280px-Kongo_Basket.jpg',
  '05': 'https://upload.wikimedia.org/wikipedia/commons/9/96/Woman%27s_ceremonial_overskirt%2C_Shoowa%2C_late_19th_century%2C_raffia_palm_fiber%2C_plain_weave%2C_cut-pile_embroidery%2C_HMA.JPG',
  '06': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Kongo_Basket.jpg/1280px-Kongo_Basket.jpg',
  '07': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Raffia_hand_bag.jpg/1000px-Raffia_hand_bag.jpg',
  '08': 'https://upload.wikimedia.org/wikipedia/commons/9/99/Panel%2C_Bushong_people%2C_mid-20th_century%2C_raffia_palm_fiber%2C_plain_weave%2C_openwork_embroidery%2C_and_wrapping%2C_HMA.JPG',
};

const FESTIVAL_START = new Date('2027-10-15T00:00:00+01:00');
const TICKET_PRICES = { Basic: 35000, VIP: 200000 } as const;

function getFestivalCountdown() {
  const remaining = Math.max(0, FESTIVAL_START.getTime() - Date.now());
  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000),
  };
}

const FestivalRegistrationForm: React.FC<{ events: any[] }> = ({ events }) => {
  const [form, setForm] = useState({ event_id: events[0]?.id || '', full_name: '', email: '', phone: '', organization: '', ticket_type: 'Basic', quantity: '1', website: '' });
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const inputClass = "w-full min-h-12 px-4 py-3 bg-white border border-[#181513]/20 text-[#181513] outline-none focus:border-[#B84A28]";
  useEffect(() => { if (events.length && !events.some(event => event.id === form.event_id)) setForm(current => ({ ...current, event_id: events[0].id })); }, [events, form.event_id]);
  const update = (field: keyof typeof form, value: string) => setForm(current => ({ ...current, [field]: value }));
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError('');
    if (!supabase) { setError('Registration is temporarily unavailable. Please try again later.'); return; }
    if (!consent) { setError('Please confirm that we may contact you about this registration.'); return; }
    setSubmitting(true);
    try {
      const { data, error: submitError } = await supabase.functions.invoke('get-involved-submit', {
        body: { type: 'event_registration', ...form, consent, website: form.website },
      });
      if (submitError || data?.error || !data?.ok) throw new Error(data?.error || submitError?.message || 'We could not complete your registration.');
      setSubmitted(true);
      setForm(current => ({ ...current, full_name: '', email: '', phone: '', organization: '', quantity: '1', website: '' }));
      setConsent(false);
    } catch (err) { setError(err instanceof Error ? err.message : 'We could not complete your registration.'); }
    finally { setSubmitting(false); }
  };
  if (submitted) return <div role="status" aria-live="polite" className="mt-10 p-8 bg-[#EAE1D1] border border-[#181513]/15"><p className="text-xs font-mono uppercase tracking-widest text-[#B84A28]">REGISTRATION RECEIVED</p><h3 className="font-editorial text-3xl mt-2">Thank you. Your place request is in.</h3><p className="text-sm text-[#57524E] mt-3">Our team will contact you with the next steps.</p></div>;
  return <form onSubmit={submit} className="mt-10 p-6 sm:p-8 bg-[#EAE1D1] border border-[#181513]/15 space-y-4">
    <div><p className="text-xs font-mono uppercase tracking-widest text-[#B84A28]">TAKE PART</p><h3 className="font-editorial text-3xl mt-2">Register your interest</h3><p className="text-sm text-[#57524E] mt-2">Submit your details and our team will follow up to confirm your registration.</p></div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <label className="sm:col-span-2"><span className="block text-xs font-bold mb-2">Event</span><select className={inputClass} value={form.event_id} onChange={e => update('event_id',e.target.value)} required>{events.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
      <label><span className="block text-xs font-bold mb-2">Full name</span><input className={inputClass} value={form.full_name} onChange={e => update('full_name',e.target.value)} required maxLength={160} autoComplete="name"/></label>
      <label><span className="block text-xs font-bold mb-2">Email address</span><input type="email" className={inputClass} value={form.email} onChange={e => update('email',e.target.value)} required maxLength={254} autoComplete="email"/></label>
      <label><span className="block text-xs font-bold mb-2">Phone number</span><input type="tel" className={inputClass} value={form.phone} onChange={e => update('phone',e.target.value)} required maxLength={40} autoComplete="tel"/></label>
      <label><span className="block text-xs font-bold mb-2">Organisation (optional)</span><input className={inputClass} value={form.organization} onChange={e => update('organization',e.target.value)} maxLength={180}/></label>
      <label><span className="block text-xs font-bold mb-2">Ticket type</span><select className={inputClass} value={form.ticket_type} onChange={e => update('ticket_type',e.target.value)}><option>Basic</option><option>VIP</option></select></label>
      <label><span className="block text-xs font-bold mb-2">Number of places (max 10)</span><input type="number" min="1" max="10" className={inputClass} value={form.quantity} onChange={e => update('quantity',e.target.value)} required/></label>
    </div>
    <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={e => update('website',e.target.value)}/></label></div>
    <label className="flex items-start gap-3 text-sm leading-relaxed text-[#57524E]"><input type="checkbox" className="mt-1 h-4 w-4 accent-[#B84A28]" checked={consent} onChange={e => setConsent(e.target.checked)} required/><span>I agree that Raffia Legacy may contact me about this event registration.</span></label>
    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    <button type="submit" disabled={submitting} className="inline-flex min-h-12 items-center justify-center px-8 bg-[#B84A28] text-white font-bold text-xs tracking-wider disabled:opacity-60">{submitting ? 'SENDING…' : 'SUBMIT REGISTRATION'}</button>
  </form>;
};

export const FestivalPage: React.FC<FestivalPageProps> = ({ onNavigate }) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const [publishedEvents, setPublishedEvents] = useState<any[]>([]);
  const [countdown, setCountdown] = useState(() => getFestivalCountdown());

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getFestivalCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    if (!supabase) return;
    supabase.from('legacy_events')
      .select('id,title,summary,starts_at,ends_at,venue,city,state,registration_url,cover_image')
      .eq('status', 'published')
      .order('starts_at', { ascending: true, nullsFirst: false })
      .limit(12)
      .then(({ data, error }) => { if (active && !error) setPublishedEvents(data || []); });
    return () => { active = false; };
  }, []);

  const faqs = [
    {
      q: 'Where will the Raffia Festival take place?',
      a: 'The flagship Raffia Festival takes place in Ikot Ekpene LGA, Akwa Ibom State, Nigeria.',
    },
    {
      q: 'What is the Raffia Festival?',
      a: 'The Raffia Festival is the flagship event of the entire project. It brings together communities, artisans, farmers, designers, artists, young people, businesses, visitors and investors for a celebration of what raffia can inspire.',
    },
    {
      q: 'What experiences are featured at the festival?',
      a: 'The festival features 8 flagship experiences: Raffia Parade, Raffia Economy Summit, Innovation Lab, Art & Design Biennale, Fashion Show, Dance & Performance (including Utta), Raffia Marketplace, and Raffia Village.',
    },
    {
      q: 'How can partners and sponsors get involved?',
      a: 'Partners can participate as Festival Sponsors, Programme Sponsors, Legacy Partners, Knowledge Partners, Media & Creative Partners, or Tourism & Destination Partners.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-28">
      {/* Dark Hero Section for High Event Energy */}
      <section className="relative bg-[#1F1A17] text-[#FAF7F2] dark-section pt-12 pb-24 px-6 lg:px-12 border-b border-[#FAF7F2]/10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Raffia_Basket_Making.jpg/1280px-Raffia_Basket_Making.jpg"
            alt="Festival Atmosphere"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-25 filter brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A17] via-[#1F1A17]/85 to-[#1F1A17]" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto">
          <button
            onClick={() => onNavigate({ type: 'home' })}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8B28B] hover:text-[#FAF7F2] transition-colors mb-12 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#C8B28B]/40 text-[#C8B28B] text-xs font-mono uppercase tracking-widest bg-black/30 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Flagship Event · Coming Soon</span>
              </div>
              <h1 className="font-editorial text-5xl sm:text-7xl lg:text-9xl font-light tracking-tight leading-[0.88] text-[#FAF7F2]">
                THE RAFFIA <br />
                <span className="italic font-normal text-[#C8B28B]">FESTIVAL</span>
              </h1>
              <p className="text-base sm:text-xl text-[#FAF7F2]/80 max-w-2xl font-light leading-relaxed pt-2 font-sans">
                The flagship event of the entire project. It brings together communities, artisans, farmers, designers, artists, young people, businesses, visitors and investors for a celebration of what raffia can inspire.
              </p>
            </div>

            <div className="lg:col-span-4 bg-[#28221D]/90 backdrop-blur-md p-6 border border-[#FAF7F2]/15 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C8B28B]">
                <MapPin className="w-4 h-4 text-[#B84A28]" />
                <span>Location</span>
              </div>
              <p className="font-editorial text-2xl font-medium text-[#FAF7F2]">
                Ikot Ekpene LGA
              </p>
              <p className="text-xs text-[#FAF7F2]/75 leading-relaxed font-sans">
                Akwa Ibom State, Nigeria
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-14 border-b border-[#181513]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#B84A28] font-bold mb-3">15–17 OCTOBER 2027 · IKOT EKPENE, AKWA IBOM</p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#181513]">THE COUNTDOWN HAS BEGUN.</h2>
            <p className="text-sm text-[#57524E] mt-3">Three days of raffia heritage, creativity, culture and opportunity.</p>
            <div className="grid grid-cols-4 gap-2 sm:gap-4 mt-7 max-w-xl">
              {([{label:'DAYS',value:countdown.days},{label:'HOURS',value:countdown.hours},{label:'MINUTES',value:countdown.minutes},{label:'SECONDS',value:countdown.seconds}]).map((unit) => (
                <div key={unit.label} className="bg-[#1F1A17] text-[#FAF7F2] text-center py-4 sm:py-5">
                  <span className="block font-editorial text-2xl sm:text-4xl tabular-nums">{String(unit.value).padStart(2,'0')}</span>
                  <span className="block text-[9px] sm:text-[10px] tracking-[0.18em] text-[#C8B28B] mt-1">{unit.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#B84A28] font-bold mb-4">FESTIVAL TICKETS</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="border border-[#181513]/15 bg-white p-5">
                <p className="text-xs uppercase tracking-widest text-[#73695E]">Basic</p>
                <p className="font-editorial text-3xl sm:text-4xl text-[#181513] mt-2">₦35,000</p>
              </div>
              <div className="border border-[#C8A978] bg-[#1F1A17] text-[#FAF7F2] p-5">
                <p className="text-xs uppercase tracking-widest text-[#C8B28B]">VIP</p>
                <p className="font-editorial text-3xl sm:text-4xl mt-2">₦200,000</p>
              </div>
            </div>
            <p className="text-xs text-[#73695E] mt-3">Ticket registration details will be announced shortly.</p>
          </div>
        </div>
      </section>

      {publishedEvents.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 border-b border-[#181513]/10">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#B84A28] block mb-2 font-bold">WHAT'S COMING UP</span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#181513]">UPCOMING EVENTS</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {publishedEvents.map((event) => (
              <article key={event.id} className="bg-white border border-[#181513]/15 overflow-hidden flex flex-col">
                {event.cover_image && <img src={event.cover_image} alt="" className="w-full aspect-[16/9] object-cover" loading="lazy"/>}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#B84A28]">{event.starts_at ? new Date(event.starts_at).toLocaleString() : 'Date to be announced'}</p>
                  <h3 className="font-editorial text-2xl font-medium mt-2">{event.title}</h3>
                  <p className="text-sm text-[#57524E] mt-3 leading-relaxed flex-1">{event.summary || ''}</p>
                  {(event.venue || event.city || event.state) && <p className="text-xs text-[#8C7355] mt-4">{[event.venue,event.city,event.state].filter(Boolean).join(' · ')}</p>}
                  {event.registration_url && <a href={event.registration_url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center justify-center min-h-11 px-5 bg-[#B84A28] text-white text-xs font-bold tracking-wider">REGISTER / LEARN MORE</a>}
                </div>
              </article>
            ))}
          </div>
          {publishedEvents.some(event => !event.registration_url) && <FestivalRegistrationForm events={publishedEvents.filter(event => !event.registration_url)} />}
        </section>
      )}

      {/* The 8 Flagship Experiences strictly from PDF Page 3 */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 border-b border-[#181513]/10">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#B84A28] block mb-2 font-bold">
            THE FLAGSHIP EVENT
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#181513]">
            EXPERIENCE RAFFIA IN MANY FORMS
          </h2>
          <p className="text-sm text-[#73695E] mt-2 font-sans">
            Eight flagship experiences from the Raffia Festival.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FESTIVAL_EXPERIENCES.map((exp) => {
            const img = EXPERIENCE_IMAGES[exp.number] || 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Raffia_Basket_Making.jpg/1280px-Raffia_Basket_Making.jpg';
            return (
              <motion.div
                key={exp.number}
                whileHover={{ y: -5 }}
                className="bg-[#FAF7F2] border border-[#181513]/15 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all group"
              >
                <div
                  onClick={() =>
                    setLightboxImage({
                      src: img,
                      title: `${exp.number}. ${exp.title}`,
                      subtitle: exp.description,
                      category: 'RAFFIA FESTIVAL',
                    })
                  }
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#241A14] cursor-pointer dark-section"
                >
                  <img
                    src={img}
                    alt={exp.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.9]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181513]/80 via-transparent to-transparent" />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#181513] text-[#C8B28B] font-mono text-xs font-bold dark-section">
                    {exp.number}
                  </div>
                  <div className="absolute top-2.5 right-2.5 p-1 bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={13} />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-editorial text-xl font-medium text-[#181513] mb-2 leading-snug">
                      {exp.title}
                    </h3>
                    <p className="text-xs text-[#57524E] leading-relaxed mb-4 font-sans">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 border-b border-[#181513]/10">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#8C7355] block mb-2 font-bold text-center">
            Information
          </span>
          <h3 className="font-editorial text-3xl sm:text-4xl font-light text-[#181513] text-center mb-8">
            Frequently Asked Questions
          </h3>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-[#181513]/10 bg-[#FAF7F2] p-5 cursor-pointer hover:border-[#181513]/30 transition-colors"
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
              >
                <div className="flex items-center justify-between text-sm font-medium text-[#181513]">
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#8C7355] transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </div>
                {activeFaq === idx && (
                  <p className="text-xs text-[#57524E] leading-relaxed mt-3 pt-3 border-t border-[#181513]/10 font-sans">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-20">
        <div className="bg-[#181513] text-[#FAF7F2] dark-section p-8 sm:p-14 text-center max-w-4xl mx-auto shadow-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C8B28B] block mb-3 font-bold">
            RAFFIA FESTIVAL 2027
          </span>
          <h3 className="font-editorial text-4xl sm:text-5xl font-light text-[#FAF7F2] mb-4">
            15–17 OCTOBER 2027
          </h3>
          <p className="text-sm sm:text-base text-[#FAF7F2]/70 leading-relaxed max-w-2xl mx-auto font-sans">
            The flagship celebration of the Raffia Legacy Project. Join us for three days of culture, craftsmanship, creativity and new possibilities.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs sm:text-sm font-bold tracking-wide text-[#C8B28B]">
            <span>RAFFIA PARADE</span><span>•</span><span>ECONOMY SUMMIT</span><span>•</span><span>INNOVATION LAB</span><span>•</span><span>FASHION</span><span>•</span><span>PERFORMANCE</span><span>•</span><span>MARKETPLACE</span><span>•</span><span>RAFFIA VILLAGE</span>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  );
};
