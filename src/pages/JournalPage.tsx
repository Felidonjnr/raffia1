import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CalendarDays, Search, Share2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { JOURNAL_CATEGORIES, JournalPost, formatJournalDate, formatJournalStoryDate } from '../lib/journal';
import { ViewRoute } from '../types';

type Props = { slug?: string; onNavigate: (route: ViewRoute) => void };

const ArticleBody: React.FC<{ body: string }> = ({ body }) => {
  const blocks = body.split(/\n\s*\n/).map(part => part.trim()).filter(Boolean);
  return <div className="journal-prose">{blocks.map((block, index) => {
    const lines = block.split('\n').filter(Boolean);
    if (lines.every(line => /^[-*]\s+/.test(line))) return <ul key={index}>{lines.map((line, i) => <li key={i}>{line.replace(/^[-*]\s+/, '')}</li>)}</ul>;
    if (lines.every(line => /^\d+\.\s+/.test(line))) return <ol key={index}>{lines.map((line, i) => <li key={i}>{line.replace(/^\d+\.\s+/, '')}</li>)}</ol>;
    if (lines.length === 1 && /^###\s+/.test(lines[0])) return <h3 key={index}>{lines[0].replace(/^###\s+/, '')}</h3>;
    if (lines.length === 1 && /^##\s+/.test(lines[0])) return <h2 key={index}>{lines[0].replace(/^##\s+/, '')}</h2>;
    if (lines.length === 1 && /^#\s+/.test(lines[0])) return <h2 key={index}>{lines[0].replace(/^#\s+/, '')}</h2>;
    return <p key={index}>{lines.map((line, i) => <React.Fragment key={i}>{i > 0 && <br/>}{line.replace(/^>\s?/, '')}</React.Fragment>)}</p>;
  })}</div>;
};

const StoryCard: React.FC<{ post: JournalPost; onClick: () => void; featured?: boolean }> = ({ post, onClick, featured }) => (
  <button onClick={onClick} className="group text-left">
    <div className={`relative overflow-hidden bg-[#DED2C0] ${featured ? 'aspect-[16/10]' : 'aspect-[5/4]'}`}>
      {post.featured_image ? <img src={post.featured_image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/> : <div className="grid h-full place-items-center bg-[#241A14] text-6xl font-serif text-[#C8A978] dark-section">R.</div>}
      <span className="absolute left-4 top-4 bg-[#F3EBDD] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#B65332]">{post.category}</span>
    </div>
    <div className="pt-5">
      <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#82776B]"><CalendarDays size={13}/>{formatJournalStoryDate(post.story_date, post.story_end_date, post.published_at)}</div>
      <h3 className={`font-bold leading-snug text-[#17120F] transition group-hover:text-[#B65332] ${featured ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>{post.title}</h3>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#73695E]">{post.excerpt}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B65332]">Read story <ArrowUpRight size={15}/></span>
    </div>
  </button>
);

export const JournalPage: React.FC<Props> = ({ slug, onNavigate }) => {
  const [posts, setPosts] = useState<JournalPost[]>([]);
  const [article, setArticle] = useState<JournalPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All stories');
  const [visible, setVisible] = useState(9);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!supabase) { setError('The journal is temporarily unavailable. Please check back soon.'); setLoading(false); return; }
      setLoading(true); setError('');
      if (slug) {
        const { data, error: fetchError } = await supabase.from('journal_posts').select('*').eq('slug', slug).eq('status', 'published').lte('published_at', new Date().toISOString()).maybeSingle();
        if (active) {
          if (fetchError) setError('We could not load this story right now.');
          else if (!data) setError('This story could not be found or is no longer available.');
          else setArticle(data as JournalPost);
          setLoading(false);
        }
      } else {
        const { data, error: fetchError } = await supabase.from('journal_posts').select('*').eq('status', 'published').lte('published_at', new Date().toISOString()).order('story_date', { ascending: false, nullsFirst: false }).order('published_at', { ascending: false }).limit(100);
        if (active) {
          if (fetchError) setError('The journal is temporarily unavailable. Please try again later.');
          else setPosts((data || []) as JournalPost[]);
          setLoading(false);
        }
      }
    };
    load();
    return () => { active = false; };
  }, [slug]);

  useEffect(() => {
    if (!article) return;
    const title = article.seo_title || `${article.title} | Raffia News & Journal`;
    const description = article.seo_description || article.excerpt;
    document.title = title;
    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.querySelector(selector) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement('meta');
        if (selector.startsWith('meta[property=')) element.setAttribute('property', selector.match(/"([^"]+)"/)?.[1] || '');
        else element.name = selector.match(/"([^"]+)"/)?.[1] || '';
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    const canonicalUrl = window.location.origin + '/journal/' + encodeURIComponent(article.slug);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = canonicalUrl;
    const structured = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description,
      image: article.featured_image ? [article.featured_image] : undefined,
      datePublished: article.published_at,
      dateModified: article.updated_at,
      author: { '@type': 'Organization', name: article.author_name || 'Raffia Legacy Editorial' },
      publisher: { '@type': 'Organization', name: 'Raffia Legacy' },
      mainEntityOfPage: canonicalUrl,
    };
    let script = document.getElementById('json-ld-structured-data');
    if (!script) { script = document.createElement('script'); script.id = 'json-ld-structured-data'; script.setAttribute('type', 'application/ld+json'); document.head.appendChild(script); }
    script.textContent = JSON.stringify(structured);
  }, [article]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(post => (category === 'All stories' || post.category === category) &&
      (!q || [post.title, post.excerpt, post.category, ...(post.tags || [])].join(' ').toLowerCase().includes(q)));
  }, [posts, query, category]);

  const openStory = (post: JournalPost) => onNavigate({ type: 'journal', slug: post.slug });
  const shareStory = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: article?.title || 'Raffia News & Journal', url });
      else if (navigator.clipboard) await navigator.clipboard.writeText(url);
    } catch { /* Share sheet dismissed. */ }
  };

  if (slug) return (
    <main className="min-h-screen bg-[#F3EBDD] pb-24 text-[#17120F]">
      <style>{`.journal-prose{color:#34291f;font-size:1.08rem;line-height:1.9}.journal-prose p{margin:0 0 1.55rem}.journal-prose h2{font-size:clamp(1.7rem,4vw,2.35rem);font-weight:800;line-height:1.2;margin:2.5rem 0 1rem;color:#211710}.journal-prose h3{font-size:1.45rem;font-weight:750;line-height:1.3;margin:2rem 0 .8rem;color:#211710}.journal-prose ul,.journal-prose ol{padding-left:1.5rem;margin:0 0 1.6rem}.journal-prose li{padding-left:.35rem;margin:.45rem 0}.journal-prose ul{list-style:disc}.journal-prose ol{list-style:decimal}`}</style>
      {loading ? <div className="mx-auto max-w-4xl px-6 py-32 text-center text-[#73695E]">Loading story…</div> : article ? (
        <>
          <header className="relative overflow-hidden bg-[#211710] text-white dark-section">
            <div className="mx-auto max-w-[1100px] px-6 pb-14 pt-12 sm:pb-20 sm:pt-16">
              <button onClick={() => onNavigate({ type: 'journal' })} className="mb-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D6B985]"><ArrowLeft size={15}/> Back to Journal</button>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D6B985]">{article.category}</p>
              <h1 className="mt-5 max-w-5xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">{article.title}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/75">{article.excerpt}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs uppercase tracking-wider text-white/60"><span>By {article.author_name || 'Raffia Legacy Editorial'}</span><span className="inline-flex items-center gap-2"><CalendarDays size={14}/>{formatJournalStoryDate(article.story_date, article.story_end_date, article.published_at)}</span><button onClick={shareStory} className="inline-flex items-center gap-2 text-[#D6B985]"><Share2 size={14}/> Share story</button></div>
            </div>
          </header>
          {article.featured_image && <div className="mx-auto -mt-1 max-w-[1280px] px-0 sm:px-6"><img src={article.featured_image} alt={article.title} className="max-h-[650px] w-full object-cover"/></div>}
          <div className="mx-auto grid max-w-[1100px] gap-12 px-6 pt-12 lg:grid-cols-[minmax(0,1fr)_220px] lg:pt-16">
            <article><ArticleBody body={article.body}/></article>
            <aside className="border-t border-[#241A14]/15 pt-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0"><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B65332]">ABOUT THIS STORY</p><p className="mt-3 text-sm leading-relaxed text-[#73695E]">Published by Raffia Legacy Journal.</p>{article.source_name && <div className="mt-6 border-t border-[#241A14]/15 pt-5"><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B65332]">SOURCE</p><p className="mt-2 text-sm text-[#73695E]">{article.source_name}</p>{article.source_url && <a href={article.source_url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#B65332] hover:underline">View original source <ArrowUpRight size={13}/></a>}</div>}{article.tags?.length > 0 && <div className="mt-6 flex flex-wrap gap-2">{article.tags.map(tag => <span key={tag} className="bg-[#E8DECE] px-2.5 py-1 text-[10px] uppercase tracking-wide text-[#6F6255]">{tag}</span>)}</div>}</aside>
          </div>
        </>
      ) : <div className="mx-auto max-w-3xl px-6 py-32 text-center"><p className="text-[#B65332]">{error || 'Story unavailable.'}</p><button onClick={() => onNavigate({ type: 'journal' })} className="mt-6 text-sm font-bold underline">Return to Journal</button></div>}
    </main>
  );

  const featured = filtered[0];
  const remainingPosts = filtered.slice(1, visible);
  return (
    <main className="min-h-screen bg-[#F3EBDD] pb-24 text-[#17120F]">
      <section className="relative overflow-hidden bg-[#211710] text-white dark-section">
        <div className="absolute inset-0 opacity-20"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Raffia_Basket_Making.jpg/1600px-Raffia_Basket_Making.jpg" alt="" className="h-full w-full object-cover"/></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#211710] via-[#211710]/90 to-[#211710]/55"/>
        <div className="relative mx-auto max-w-[1560px] px-6 py-24 sm:py-32 lg:px-12">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D6B985]">THE RAFFIA LEGACY JOURNAL</span>
          <h1 className="mt-5 max-w-5xl text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">NEWS. IDEAS.<br/><span className="font-serif font-normal italic text-[#D6B985]">LIVING HERITAGE.</span></h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">Stories, updates and perspectives from across the raffia world—documenting the people, culture, creativity and enterprise shaping what comes next.</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1560px] px-6 py-16 lg:px-12">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div><span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B65332]">THE LATEST</span><h2 className="mt-2 text-3xl font-extrabold sm:text-5xl">From the journal</h2></div>
          <label className="flex min-h-12 w-full items-center gap-3 border border-[#241A14]/20 bg-white/50 px-4 lg:max-w-sm"><Search size={17} className="text-[#8B7E70]"/><input value={query} onChange={e => {setQuery(e.target.value);setVisible(9);}} placeholder="Search stories…" className="w-full bg-transparent text-sm outline-none placeholder:text-[#8B7E70]"/></label>
        </div>
        <div className="mb-9 flex gap-2 overflow-x-auto pb-2">{['All stories', ...JOURNAL_CATEGORIES].map(item => <button key={item} onClick={() => {setCategory(item);setVisible(9);}} className={`shrink-0 border px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition ${category === item ? 'border-[#241A14] bg-[#241A14] text-white' : 'border-[#241A14]/20 text-[#65594D] hover:border-[#B65332] hover:text-[#B65332]'}`}>{item}</button>)}</div>
        {loading ? <div className= dark-section"py-20 text-center text-sm text-[#73695E]">Loading the latest stories…</div> : error ? <div className="py-20 text-center text-sm text-[#B65332]">{error}</div> : filtered.length === 0 ? <div className="border border-[#241A14]/15 bg-white/30 px-6 py-20 text-center"><p className="text-xl font-bold">No stories found.</p><p className="mt-2 text-sm text-[#73695E]">Try another search or category.</p></div> : (
          <>
            {featured && <div className="mb-14 grid gap-8 border-b border-[#241A14]/15 pb-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"><StoryCard post={featured} featured onClick={() => openStory(featured)}/><div className="lg:pl-5"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B65332]">FEATURED STORY</p><h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">{featured.title}</h2><p className="mt-5 text-base leading-relaxed text-[#73695E]">{featured.excerpt}</p><button onClick={() => openStory(featured)} className="mt-8 inline-flex items-center gap-3 bg-[#B65332] px-6 py-4 text-xs font-bold uppercase tracking-widest text-white">Read the story <ArrowUpRight size={16}/></button></div></div>}
            {remainingPosts.length > 0 && <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{remainingPosts.map(post => <StoryCard key={post.id} post={post} onClick={() => openStory(post)}/>)}</div>}
            {filtered.length > visible && <div className="mt-14 text-center"><button onClick={() => setVisible(v => v + 9)} className="border border-[#241A14]/30 px-7 py-4 text-xs font-bold uppercase tracking-widest hover:border-[#B65332] hover:text-[#B65332]">Load more stories</button></div>}
          </>
        )}
      </section>
    </main>
  );
};
