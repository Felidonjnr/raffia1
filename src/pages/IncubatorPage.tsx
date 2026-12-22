import React, { useState } from 'react';
import { ViewRoute } from '../types';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Clock3, Lightbulb,
  BriefcaseBusiness, Users, Palette, Factory, Store, Boxes, Leaf,
  GraduationCap, Handshake, ChevronDown,
} from 'lucide-react';

interface IncubatorPageProps {
  onNavigate: (route: ViewRoute) => void;
}

// Add the published Google Form URL as VITE_RAFFIA_INCUBATOR_GOOGLE_FORM_URL
// in the Vercel project environment when the form is ready.
const GOOGLE_FORM_URL = ((import.meta as any).env?.VITE_RAFFIA_INCUBATOR_GOOGLE_FORM_URL || '').trim();

type FundingPath = 'fully-funded' | 'partially-funded' | 'self-funded';

const fundingOptions: {
  id: FundingPath;
  number: string;
  title: string;
  summary: string;
  detail: string;
  action: string;
  accent: string;
}[] = [
  {
    id: 'fully-funded',
    number: '01',
    title: 'Fully Funded',
    summary: 'For applicants who need full financial support to participate.',
    detail: 'Request consideration for full programme sponsorship. You will be asked to explain your idea, your need for support and what participation could help you achieve.',
    action: 'APPLY FOR FULL FUNDING',
    accent: 'border-[#B65332]',
  },
  {
    id: 'partially-funded',
    number: '02',
    title: 'Partially Funded',
    summary: 'For applicants who can contribute towards the programme cost but need additional support.',
    detail: 'Tell us what contribution you may be able to make and the level of support you are requesting. The organisers will communicate the applicable cost and any approved support before payment.',
    action: 'APPLY FOR PARTIAL FUNDING',
    accent: 'border-[#C8A978]',
  },
  {
    id: 'self-funded',
    number: '03',
    title: 'Self-Funded',
    summary: 'For individuals or businesses ready to cover their own participation.',
    detail: 'Register through the self-funded pathway. The programme fee and payment instructions will be communicated before you are asked to make any payment.',
    action: 'REGISTER AS SELF-FUNDED',
    accent: 'border-[#241A14]',
  },
];

const audience = [
  { icon: BriefcaseBusiness, title: 'Business owners', text: 'Businesses looking to develop a raffia product line, service or new market opportunity.' },
  { icon: Lightbulb, title: 'Aspiring entrepreneurs', text: 'People with an idea they want to turn into a viable raffia-based venture.' },
  { icon: Palette, title: 'Artisans and creatives', text: 'Makers, designers and creative practitioners ready to expand their skills and products.' },
  { icon: Factory, title: 'Innovators and startups', text: 'Teams exploring new uses of raffia, production methods and commercial applications.' },
  { icon: Store, title: 'Service providers', text: 'People building services around sourcing, processing, packaging, distribution or retail.' },
  { icon: Users, title: 'Collaborators', text: 'People interested in building partnerships across the raffia value chain.' },
];

const learningAreas = [
  { icon: Leaf, title: 'Raffia and its potential', text: 'Understand the material, its properties, sourcing and opportunities across different industries.' },
  { icon: Lightbulb, title: 'Opportunity discovery', text: 'Identify customer needs, market gaps and ideas that can become useful products or services.' },
  { icon: Boxes, title: 'Product and service development', text: 'Shape concepts, explore prototypes and plan how an idea can be made practical.' },
  { icon: Factory, title: 'Production and quality', text: 'Explore production processes, materials, quality standards and practical planning.' },
  { icon: BriefcaseBusiness, title: 'Business and financial skills', text: 'Build understanding of business models, costing, pricing, revenue and planning.' },
  { icon: Store, title: 'Branding and market access', text: 'Learn about product presentation, packaging, storytelling, marketing, sales and distribution.' },
];

const faqs = [
  {
    question: 'Do I need to already own a business?',
    answer: 'No. The programme is intended for existing business owners as well as people with a serious idea for a raffia-based product or service. Applicants should be ready to explain what they want to develop.',
  },
  {
    question: 'Do I need previous experience working with raffia?',
    answer: 'Not necessarily. Makers and experienced practitioners are welcome, but the programme also aims to help entrepreneurs and innovators explore new applications for raffia.',
  },
  {
    question: 'How much does the programme cost?',
    answer: 'The programme fee has not yet been finalised. Applicants will receive the confirmed fee and relevant payment information before any payment is requested.',
  },
  {
    question: 'What does the funding cover?',
    answer: 'The scope of full and partial funding is still being finalised. The organisers will clearly communicate what any approved support covers before applicants accept a place.',
  },
  {
    question: 'How will applications and funding requests be considered?',
    answer: 'When registration opens, applications will be reviewed in the order received, subject to eligibility and available places. Applying early will not automatically guarantee acceptance or funding.',
  },
  {
    question: 'When and where will the programme take place?',
    answer: 'The programme schedule, delivery format and location will be communicated when confirmed. Applicants will receive the relevant details before they commit to participation.',
  },
];

export const IncubatorPage: React.FC<IncubatorPageProps> = ({ onNavigate }) => {
  const [selectedPath, setSelectedPath] = useState<FundingPath | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const choosePath = (path: FundingPath) => {
    setSelectedPath(path);
    window.setTimeout(() => {
      document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  const selectedOption = fundingOptions.find((option) => option.id === selectedPath);

  return (
    <main className="min-h-screen bg-[#F3EBDD] text-[#11100E]">
      {/* Programme hero */}
      <section className="relative isolate min-h-[640px] lg:min-h-[720px] flex items-end overflow-hidden bg-[#241A14] text-[#F3EBDD] dark-section">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Kongo_Basket.jpg/1280px-Kongo_Basket.jpg"
          alt="Handcrafted raffia woven object"
          referrerPolicy="no-referrer"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#16110E]/95 via-[#241A14]/75 to-[#241A14]/25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#16110E]/90 via-transparent to-[#16110E]/10" />
        <div className="relative w-full max-w-[1560px] mx-auto px-6 sm:px-12 pt-10 pb-16 sm:pb-20">
          <button
            onClick={() => onNavigate({ type: 'home' })}
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#C8A978] hover:text-white transition-colors mb-14"
          >
            <ArrowLeft size={16} /> Return to Homepage
          </button>
          <div className="max-w-4xl">
            <p className="text-xs sm:text-sm font-bold tracking-[0.24em] uppercase text-[#C8A978] mb-5">RAFFIA LEGACY PROJECT</p>
            <h1 className="max-w-4xl text-4xl sm:text-6xl lg:text-[5.5rem] font-black leading-[0.98] tracking-[-0.04em]">
              RAFFIA INCUBATION
              <span className="block text-[#D17A52] font-serif italic font-normal tracking-[-0.03em]">AND TRAINING PROGRAM.</span>
            </h1>
            <p className="max-w-2xl mt-7 text-base sm:text-xl text-white/85 leading-relaxed">
              The Raffia Incubation and Training Program is an opportunity for business owners, aspiring entrepreneurs, artisans and innovators to develop products, services and businesses around the possibilities of raffia.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button
                onClick={() => document.getElementById('funding-options')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex min-h-13 items-center justify-center gap-2 px-7 py-4 bg-[#B65332] text-white text-xs sm:text-sm font-bold tracking-wider hover:bg-[#C96540] transition-colors"
              >
                VIEW PARTICIPATION OPTIONS <ArrowRight size={17} />
              </button>
              <button
                onClick={() => document.getElementById('programme')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex min-h-13 items-center justify-center px-7 py-4 border border-white/45 text-white text-xs sm:text-sm font-bold tracking-wider hover:bg-white hover:text-[#241A14] transition-colors"
              >
                ABOUT THE PROGRAMME
              </button>
            </div>
          </div>
          <div className="mt-14 pt-5 border-t border-white/20 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl text-[10px] sm:text-xs font-bold tracking-[0.14em] text-white/75 uppercase">
            <span>IDEA DEVELOPMENT</span>
            <span>PRODUCT CREATION</span>
            <span>BUSINESS SKILLS</span>
            <span>MARKET OPPORTUNITY</span>
          </div>
        </div>
      </section>

      {/* Programme introduction */}
      <section id="programme" className="scroll-mt-24 py-20 sm:py-28 px-6 sm:px-12">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B65332] mb-4">THE OPPORTUNITY</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02]">
              FROM RAFFIA
              <span className="block font-serif italic font-normal text-[#B65332]">TO ENTERPRISE.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#51483F] leading-relaxed">
            <p>
              Raffia has possibilities that reach far beyond traditional craft. It can inspire products, services, experiences and new forms of enterprise across design, fashion, interiors, lifestyle, tourism, production and more.
            </p>
            <p>
              This programme is designed to help participants explore those possibilities, develop practical ideas and strengthen the business thinking needed to take an opportunity further.
            </p>
            <p className="font-semibold text-[#241A14]">
              Whether you are starting with an idea or looking to expand an existing business, the programme creates a pathway to explore what you can build with raffia.
            </p>
          </div>
        </div>
      </section>

      {/* Who should apply */}
      <section className="py-20 sm:py-24 px-6 sm:px-12 bg-[#EAE1D1] border-y border-[#241A14]/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B65332] mb-3">WHO SHOULD APPLY</p>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight">BRING YOUR IDEA, EXPERIENCE OR AMBITION.</h2>
            <p className="mt-4 text-sm sm:text-base text-[#73695E] leading-relaxed">
              You do not have to be an established raffia business. You should have an interest, skill or idea that can create value using raffia.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {audience.map(({ icon: Icon, title, text }) => (
              <article key={title} className="bg-[#F3EBDD] border border-[#241A14]/10 p-6 sm:p-7 min-h-[190px]">
                <Icon size={22} className="text-[#B65332] mb-7" />
                <h3 className="text-lg font-black mb-2">{title}</h3>
                <p className="text-sm text-[#73695E] leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Training areas */}
      <section className="py-20 sm:py-28 px-6 sm:px-12">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B65332] mb-3">WHAT THE PROGRAMME EXPLORES</p>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight">DEVELOP THE IDEA. BUILD THE CAPABILITY.</h2>
            <p className="mt-4 text-sm sm:text-base text-[#73695E] leading-relaxed">
              Learning is intended to connect practical development with the realities of building and growing an enterprise. The final training schedule and modules will be shared when confirmed.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {learningAreas.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="border-t-2 border-[#B65332] bg-white/55 p-6 sm:p-7">
                <div className="flex items-center justify-between mb-8">
                  <Icon size={23} className="text-[#B65332]" />
                  <span className="text-xs font-bold tracking-widest text-[#9A8D7B]">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-black mb-3">{title}</h3>
                <p className="text-sm text-[#73695E] leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Participant journey */}
      <section className="py-20 sm:py-24 px-6 sm:px-12 bg-[#241A14] text-[#F3EBDD] dark-section">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8A978] mb-3">THE PARTICIPANT JOURNEY</p>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight">AN IDEA CAN BECOME SOMETHING REAL.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-y border-white/15">
            {[
              ['01', 'APPLICATIONS OPEN', 'When registration opens, submit your background, idea and preferred participation pathway.'],
              ['02', 'CONNECT', 'The programme team reviews applications in the order received and contacts eligible applicants as places allow.'],
              ['03', 'DEVELOP', 'Explore training, practical development and business-building activities as confirmed by the programme.'],
              ['04', 'MOVE FORWARD', 'Build a clearer pathway towards testing, presenting or growing your raffia-based venture.'],
            ].map(([number, title, description]) => (
              <div key={number} className="py-7 px-5 border-b sm:border-b-0 sm:border-r border-white/15 last:border-0">
                <span className="text-sm font-bold text-[#C8A978]">{number}</span>
                <h3 className="text-xl font-black mt-7 mb-3">{title}</h3>
                <p className="text-sm text-white/65 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding pathways */}
      <section id="funding-options" className="scroll-mt-24 py-20 sm:py-28 px-6 sm:px-12 bg-[#EAE1D1]">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B65332] mb-3">PARTICIPATION OPTIONS</p>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight">CHOOSE HOW YOU WANT TO PARTICIPATE.</h2>
            <p className="mt-5 text-sm sm:text-base text-[#73695E] leading-relaxed">
              Select the option that best describes the support you need. All applicants complete the same application form, with additional questions based on their selected funding pathway.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {fundingOptions.map((option) => (
              <article key={option.id} className={`relative flex flex-col bg-[#F3EBDD] border-t-4 ${option.accent} border-x border-b border-[#241A14]/10 p-7 sm:p-8 shadow-sm`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#B65332]">PATHWAY {option.number}</span>
                  {option.id === 'fully-funded' ? <Handshake size={22} className="text-[#B65332]" /> : option.id === 'partially-funded' ? <GraduationCap size={22} className="text-[#8C7355]" /> : <BriefcaseBusiness size={22} className="text-[#241A14]" />}
                </div>
                <h3 className="text-2xl sm:text-3xl font-black mt-8 mb-3">{option.title}</h3>
                <p className="text-sm font-semibold text-[#241A14] leading-relaxed">{option.summary}</p>
                <p className="text-sm text-[#73695E] leading-relaxed mt-4 flex-1">{option.detail}</p>
                <button
                  onClick={() => GOOGLE_FORM_URL && choosePath(option.id)}
                  disabled={!GOOGLE_FORM_URL}
                  aria-disabled={!GOOGLE_FORM_URL}
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 bg-[#241A14] text-white text-xs font-bold tracking-wider hover:bg-[#B65332] transition-colors disabled:cursor-not-allowed disabled:opacity-60 dark-section"
                >
                  {GOOGLE_FORM_URL ? option.action : 'APPLICATIONS NOT OPEN'} <ArrowUpRight size={16} />
                </button>
              </article>
            ))}
          </div>

          <div className="mt-8 p-5 sm:p-6 bg-[#241A14] text-[#F3EBDD] dark-section grid grid-cols-1 md:grid-cols-[auto_1fr] gap-4 items-start">
            <Clock3 size={23} className="text-[#C8A978]" />
            <div>
              <h3 className="font-bold text-base">Applications are handled in the order they are received.</h3>
              <p className="text-sm text-white/70 mt-2 leading-relaxed">
                Applications and funding requests are subject to eligibility and available places. Early submission is encouraged, but applying first does not automatically guarantee acceptance or sponsorship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Application / Google Form bridge */}
      <section id="application-form" className="scroll-mt-24 py-20 sm:py-28 px-6 sm:px-12">
        <div className="max-w-[1100px] mx-auto bg-white border border-[#241A14]/10 shadow-sm">
          <div className="p-7 sm:p-12 bg-[#241A14] text-[#F3EBDD] dark-section">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8A978] mb-3">APPLICATION INFORMATION</p>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight">{GOOGLE_FORM_URL ? 'APPLICATIONS ARE OPEN.' : 'APPLICATIONS HAVE NOT OPENED YET.'}</h2>
            <p className="max-w-2xl mt-5 text-sm sm:text-base text-white/75 leading-relaxed">
              {GOOGLE_FORM_URL ? 'Use the official application form to submit your details and select your funding pathway.' : 'The programme structure is being prepared. The official application link, confirmed fee, schedule and participation details will be published here when registration opens.'}
            </p>
          </div>
          <div className="p-7 sm:p-12">
            {selectedOption && (
              <div className="p-4 mb-6 bg-[#EAE1D1] border-l-4 border-[#B65332]">
                <p className="text-xs font-bold uppercase tracking-widest text-[#B65332]">YOUR SELECTED PATHWAY</p>
                <p className="font-black text-lg mt-1">{selectedOption.title}</p>
                <p className="text-sm text-[#73695E] mt-1">Choose “{selectedOption.title}” as your funding pathway in the Google Form so your application is routed correctly.</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              <div>
                <h3 className="font-black mb-2">Programme fee</h3>
                <p className="text-sm text-[#73695E] leading-relaxed">The programme fee is being finalised. Confirmed fees and payment instructions will be shared before any payment is requested.</p>
              </div>
              <div>
                <h3 className="font-black mb-2">Funding coverage</h3>
                <p className="text-sm text-[#73695E] leading-relaxed">The scope of full and partial support is being finalised and will be clearly explained to applicants before acceptance.</p>
              </div>
            </div>

            {GOOGLE_FORM_URL ? (
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-2 px-8 py-4 bg-[#B65332] text-white text-sm font-bold tracking-wider hover:bg-[#9F452A] transition-colors"
              >
                OPEN GOOGLE APPLICATION FORM <ArrowUpRight size={17} />
              </a>
            ) : (
              <div role="status" className="p-5 bg-[#F3EBDD] border border-[#241A14]/10">
                <p className="font-bold">Registration is not yet open.</p>
                <p className="text-sm text-[#73695E] mt-2 leading-relaxed">The official application form and confirmed programme information will be published here once they are ready. Please do not send payment to unofficial accounts.</p>
              </div>
            )}
            <p className="text-xs text-[#8A8177] mt-5 leading-relaxed">
              Please do not make any payment until you have received official programme information and payment instructions from the organisers.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 px-6 sm:px-12 bg-[#EAE1D1] border-t border-[#241A14]/10">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B65332] mb-3">QUESTIONS & ANSWERS</p>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight">GOOD IDEAS START WITH CLEAR INFORMATION.</h2>
          </div>
          <div className="border-t border-[#241A14]/15">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="border-b border-[#241A14]/15">
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  aria-expanded={activeFaq === index}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-bold text-sm sm:text-base">{faq.question}</span>
                  <ChevronDown size={18} className={`shrink-0 transition-transform ${activeFaq === index ? 'rotate-180 text-[#B65332]' : ''}`} />
                </button>
                {activeFaq === index && <p className="pb-5 pr-8 text-sm text-[#73695E] leading-relaxed">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 sm:py-28 px-6 sm:px-12 bg-[#241A14] text-[#F3EBDD] dark-section text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#C8A978] mb-4">RAFFIA HERITAGE. NEW POSSIBILITIES.</p>
          <h2 className="text-4xl sm:text-6xl font-black leading-tight">DEVELOP SKILLS. CREATE VALUE. BUILD ENTERPRISE.</h2>
          <p className="max-w-2xl mx-auto mt-6 text-sm sm:text-lg text-white/70 leading-relaxed">
            Learn about the programme and check this page for the official application announcement.
          </p>
          <button
            onClick={() => document.getElementById('funding-options')?.scrollIntoView({ behavior: 'smooth' })}
            className="mt-8 inline-flex min-h-13 items-center justify-center gap-2 px-8 py-4 bg-[#B65332] text-white text-sm font-bold tracking-wider hover:bg-[#C96540] transition-colors"
          >
            VIEW PARTICIPATION OPTIONS <ArrowRight size={17} />
          </button>
          <button onClick={() => onNavigate({ type: 'home' })} className="block mx-auto mt-7 text-xs font-bold tracking-widest text-white/60 hover:text-white">
            RETURN TO RAFFIA LEGACY
          </button>
        </div>
      </section>
    </main>
  );
};
