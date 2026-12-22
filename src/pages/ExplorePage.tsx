import React from 'react';
import { ArrowUpRight, FileText, Users, BookOpen } from 'lucide-react';
import { ViewRoute } from '../types';

interface ExplorePageProps { section?: string; onNavigate: (route: ViewRoute) => void; }

const DESTINATIONS: { number: string; title: string; description: string; detail: string; icon: React.ElementType; route: ViewRoute; action: string }[] = [
  { number: '01', title: 'News & Journal', description: 'Follow the latest raffia news, project updates, people, events and ideas.', detail: 'A growing editorial record of the people, places, projects and developments shaping the raffia ecosystem.', icon: FileText, route: { type: 'journal' }, action: 'READ THE JOURNAL' },
  { number: '02', title: 'People & Makers', description: 'Meet the artisans, designers, creatives and businesses working with raffia.', detail: 'Discover the makers and enterprises behind raffia products, skills and creative practice.', icon: Users, route: { type: 'makers' }, action: 'MEET THE MAKERS' },
  { number: '03', title: 'Raffia Knowledge Hub', description: 'Understand the material, its heritage, cultural significance and future possibilities.', detail: 'Explore knowledge about raffia, from traditional practice to contemporary applications.', icon: BookOpen, route: { type: 'raffia' }, action: 'DISCOVER RAFFIA' },
];

export const ExplorePage: React.FC<ExplorePageProps> = ({ onNavigate }) => (
  <main className="min-h-screen bg-[#F3EBDD] text-[#11100E]">
    <section className="relative overflow-hidden bg-[#241A14] text-white dark-section">
      <div className="absolute inset-0 opacity-25"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Raffia_Basket_Making.jpg/1600px-Raffia_Basket_Making.jpg" alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" /></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#241A14] via-[#241A14]/90 to-[#241A14]/55" />
      <div className="relative max-w-[1560px] mx-auto px-6 lg:px-12 py-24 sm:py-32">
        <span className="text-sm tracking-[0.25em] uppercase font-bold text-[#C8A978]">EXPLORE RAFFIA LEGACY</span>
        <h1 className="mt-4 max-w-5xl text-6xl sm:text-8xl lg:text-[8rem] leading-[0.86] font-black tracking-[-0.05em]">STORIES.<br /><span className="font-serif italic font-normal text-[#C8A978]">PEOPLE. KNOWLEDGE.</span></h1>
        <p className="mt-8 max-w-2xl text-lg sm:text-xl text-white/80 leading-relaxed">Explore the stories, people and knowledge connected to raffia heritage, creativity and enterprise.</p>
      </div>
    </section>
    <section className="max-w-[1320px] mx-auto px-6 lg:px-12 py-20 sm:py-28">
      <div className="max-w-3xl mb-12">
        <span className="text-sm tracking-[0.2em] uppercase font-bold text-[#B65332]">DISCOVER THE LEGACY</span>
        <h2 className="mt-3 text-4xl sm:text-6xl font-extrabold tracking-tight">GO DEEPER INTO<br /><span className="font-serif italic font-normal text-[#B65332]">THE STORY.</span></h2>
        <p className="mt-5 text-base sm:text-lg text-[#73695E] leading-relaxed">A focused collection of useful destinations. Each link takes you to an active part of the website.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {DESTINATIONS.map(({ number, title, description, detail, icon: Icon, route, action }) => (
          <button key={number} onClick={() => onNavigate(route)} className="group text-left min-h-[300px] p-7 sm:p-8 border border-[#241A14]/15 bg-[#EAE1D1] hover:border-[#B65332]/70 hover:-translate-y-1 transition-all flex flex-col justify-between">
            <div className="flex items-center justify-between"><span className="text-sm tracking-[0.18em] font-bold text-[#B65332]">{number}</span><Icon size={25} className="text-[#B65332]" /></div>
            <div><h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{title}</h2><p className="mt-3 text-base leading-relaxed text-[#73695E]">{description}</p><p className="mt-3 text-sm leading-relaxed text-[#51483F]">{detail}</p><span className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B65332]">{action}<ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1" /></span></div>
          </button>
        ))}
      </div>
    </section>
  </main>
);
