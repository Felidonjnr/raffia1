import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { JournalPost, formatJournalStoryDate } from '../lib/journal';
import { ViewRoute } from '../types';

export const JournalHighlights: React.FC<{ onNavigate: (route: ViewRoute) => void }> = ({ onNavigate }) => {
  const [posts, setPosts] = useState<JournalPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!supabase) { setLoading(false); return; }
      const { data, error } = await supabase.from('journal_posts')
        .select('id,title,slug,excerpt,category,featured_image,author_name,published_at,created_at,status,tags,body,updated_at,story_date,story_end_date')
        .eq('status', 'published').lte('published_at', new Date().toISOString())
        .order('story_date', { ascending: false, nullsFirst: false }).order('published_at', { ascending: false }).limit(3);
      if (active) {
        if (!error) setPosts((data || []) as JournalPost[]);
        setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, []);

  return (
    <section className="bg-[#F3EBDD] border-b border-[#241A14]/15 px-6 py-20 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1560px]">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="mb-3 block text-xs font-bold uppercase tracking-[0.22em] text-[#B65332]">THE RAFFIA JOURNAL</span>
            <h2 className="text-4xl font-extrabold tracking-tight text-[#11100E] sm:text-6xl">Stories worth<br/><span className="font-serif font-normal italic text-[#B65332]">coming back for.</span></h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#73695E] sm:text-base">News, people, ideas and developments shaping the world of raffia.</p>
          </div>
          <button onClick={() => onNavigate({ type: 'journal' })} className="inline-flex min-h-12 items-center gap-3 border border-[#241A14]/25 px-5 text-xs font-bold uppercase tracking-widest text-[#241A14] transition hover:border-[#B65332] hover:text-[#B65332]">
            View all stories <ArrowUpRight size={16}/>
          </button>
        </div>
        {loading ? (
          <div className="grid gap-5 md:grid-cols-3">{[0,1,2].map(i => <div key={i} className="aspect-[5/4] animate-pulse bg-[#E5DACA]"/>)}</div>
        ) : posts.length === 0 ? (
          <div className="border border-[#241A14]/15 bg-[#EAE1D1] px-7 py-10 sm:px-10"><p className="text-xl font-bold text-[#241A14]">The next story is being prepared.</p><p className="mt-2 max-w-xl text-sm leading-relaxed text-[#73695E]">Check back for updates, conversations and discoveries from across the raffia world.</p></div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post, index) => (
              <button key={post.id} onClick={() => onNavigate({ type: 'journal', slug: post.slug })} className="group text-left">
                <div className="relative aspect-[5/4] overflow-hidden bg-[#DED2C0]">
                  {post.featured_image ? <img src={post.featured_image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/> : <div className="grid h-full place-items-center bg-[#241A14] text-[#C8A978] font-serif text-5xl">R.</div>}
                  <span className="absolute left-4 top-4 bg-[#F3EBDD] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#B65332]">{post.category}</span>
                </div>
                <div className="pt-5">
                  <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#82776B]"><CalendarDays size={13}/>{formatJournalStoryDate(post.story_date, post.story_end_date, post.published_at)}</div>
                  <h3 className="text-xl font-bold leading-snug text-[#17120F] transition group-hover:text-[#B65332] sm:text-2xl">{post.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#73695E]">{post.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B65332]">Read story <ArrowUpRight size={15}/></span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
