import React, { useEffect, useMemo, useState } from 'react';
import { Eye, FilePlus2, ImagePlus, Pencil, RefreshCw, Save, Search, Trash2, X } from 'lucide-react';
import { JOURNAL_CATEGORIES, JournalPost, formatJournalDate, journalSlug } from '../lib/journal';

type Props = { client: any; userId?: string };
type Draft = Partial<JournalPost> & { tagsText: string };
const blankDraft = (): Draft => ({ title: '', slug: '', excerpt: '', body: '', category: JOURNAL_CATEGORIES[0], tags: [], tagsText: '', featured_image: '', author_name: 'Raffia Legacy Editorial', source_name: '', source_url: '', status: 'draft', published_at: '', story_date: '', story_end_date: '' });

export const JournalAdminPanel: React.FC<Props> = ({ client, userId }) => {
  const [posts, setPosts] = useState<JournalPost[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(false);

  const load = async () => {
    if (!client) return;
    setLoading(true); setError('');
    const { data, error: fetchError } = await client.from('journal_posts').select('*').order('created_at', { ascending: false }).limit(250);
    if (fetchError) setError(fetchError.message);
    else setPosts((data || []) as JournalPost[]);
    setLoading(false);
  };
  useEffect(() => { load(); }, [client]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter(post => (filter === 'all' || post.status === filter) && (!q || [post.title, post.category, post.author_name, post.slug].join(' ').toLowerCase().includes(q)));
  }, [posts, search, filter]);

  const set = (key: keyof Draft, value: any) => setDraft(current => current ? ({ ...current, [key]: value }) : current);
  const edit = (post?: JournalPost) => {
    setDraft(post ? { ...post, tagsText: (post.tags || []).join(', ') } : blankDraft());
    setPreview(false); setNotice(''); setError('');
  };

  const upload = async (file?: File) => {
    if (!file || !client) return;
    if (!file.type.startsWith('image/')) { setError('Choose an image file.'); return; }
    if (file.size > 8 * 1024 * 1024) { setError('Image must be 8 MB or smaller.'); return; }
    setUploading(true); setError('');
    const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-');
    const path = `journal/${Date.now()}-${safe}`;
    const { error: uploadError } = await client.storage.from('journal-media').upload(path, file, { upsert: false });
    if (uploadError) setError(`Image upload failed: ${uploadError.message}. Apply the Journal migration and storage policies first.`);
    else {
      const { data } = client.storage.from('journal-media').getPublicUrl(path);
      set('featured_image', data.publicUrl);
      setNotice('Featured image uploaded.');
    }
    setUploading(false);
  };

  const save = async (status: 'draft' | 'published' | 'archived') => {
    if (!client || !draft) return;
    const title = String(draft.title || '').trim();
    const body = String(draft.body || '').trim();
    const slug = journalSlug(String(draft.slug || title));
    if (!title || !slug || !String(draft.excerpt || '').trim() || !body) { setError('Title, slug, excerpt and article body are required.'); return; }
    setSaving(true); setError(''); setNotice('');
    const publishedAt = draft.published_at ? new Date(draft.published_at).toISOString() : status === 'published' ? new Date().toISOString() : null;
    const payload: Record<string, any> = {
      title, slug, excerpt: String(draft.excerpt).trim(), body,
      category: draft.category || JOURNAL_CATEGORIES[0],
      tags: String(draft.tagsText || '').split(',').map(tag => tag.trim()).filter(Boolean),
      featured_image: String(draft.featured_image || '').trim() || null,
      author_name: String(draft.author_name || '').trim() || 'Raffia Legacy Editorial',
      source_name: String(draft.source_name || '').trim() || null,
      source_url: String(draft.source_url || '').trim() || null,
      story_date: String(draft.story_date || '').trim() || null,
      story_end_date: String(draft.story_end_date || '').trim() || null,
      status, published_at: status === 'published' ? publishedAt : draft.published_at ? publishedAt : null,
      seo_title: String(draft.seo_title || '').trim() || null,
      seo_description: String(draft.seo_description || '').trim() || null,
      updated_by: userId || null,
    };
    if (!draft.id) payload.created_by = userId || null;
    const result = draft.id
      ? await client.from('journal_posts').update(payload).eq('id', draft.id).select().single()
      : await client.from('journal_posts').insert(payload).select().single();
    if (result.error) setError(result.error.message);
    else {
      setNotice(status === 'published' ? (publishedAt && new Date(publishedAt).getTime() > Date.now() ? 'Story scheduled for publication.' : 'Story published.') : status === 'archived' ? 'Story archived.' : 'Draft saved.');
      setDraft(null); await load();
    }
    setSaving(false);
  };

  const remove = async (post: JournalPost) => {
    if (!client || !window.confirm(`Delete “${post.title}”? This cannot be undone.`)) return;
    const { error: deleteError } = await client.from('journal_posts').delete().eq('id', post.id);
    if (deleteError) setError(deleteError.message);
    else { setNotice('Story deleted.'); await load(); }
  };

  const inputClass = 'mt-2 w-full border border-[#241A14]/15 bg-white px-4 py-3 text-sm text-[#241A14] outline-none focus:border-[#B65332]';
  return (
    <div className="max-w-7xl space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-[#B65332]">EDITORIAL DESK</span><h2 className="text-4xl font-bold tracking-tight text-[#181513]">News & Journal</h2><p className="mt-2 max-w-2xl text-sm text-[#6F6255]">Write, schedule and publish stories for the Raffia Legacy Journal.</p></div>
        {!draft && <button onClick={() => edit()} className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#B65332] px-5 text-xs font-bold uppercase tracking-widest text-white"><FilePlus2 size={16}/> New story</button>}
      </div>
      {notice && <p role="status" className="border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}
      {error && <p role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {draft ? (
        <div className="border border-[#241A14]/15 bg-[#F3EBDD] p-5 sm:p-8">
          <div className="mb-7 flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-[#B65332]">{draft.id ? 'EDIT STORY' : 'NEW STORY'}</p><h3 className="mt-1 text-2xl font-bold">{draft.title || 'Untitled story'}</h3></div><button onClick={() => setDraft(null)} aria-label="Close editor" className="p-2"><X/></button></div>
          <div className="grid gap-5 lg:grid-cols-2">
            <label className="text-xs font-bold uppercase tracking-wider">Story title<input className={inputClass} value={draft.title || ''} onChange={e => {const title=e.target.value;set('title',title);if(!draft.id && !draft.slug)set('slug',journalSlug(title));}} required/></label>
            <label className="text-xs font-bold uppercase tracking-wider">URL slug<input className={inputClass} value={draft.slug || ''} onChange={e => set('slug',journalSlug(e.target.value))}/></label>
            <label className="text-xs font-bold uppercase tracking-wider lg:col-span-2">Short excerpt<textarea rows={3} className={inputClass} value={draft.excerpt || ''} onChange={e => set('excerpt',e.target.value)}/></label>
            <label className="text-xs font-bold uppercase tracking-wider">Category<select className={inputClass} value={draft.category || JOURNAL_CATEGORIES[0]} onChange={e => set('category',e.target.value)}>{JOURNAL_CATEGORIES.map(item=><option key={item}>{item}</option>)}</select></label>
            <label className="text-xs font-bold uppercase tracking-wider">Author<input className={inputClass} value={draft.author_name || ''} onChange={e => set('author_name',e.target.value)}/></label>
            <label className="text-xs font-bold uppercase tracking-wider lg:col-span-2">Tags <span className="font-normal normal-case text-[#82776B]">(comma separated)</span><input className={inputClass} value={draft.tagsText || ''} onChange={e => set('tagsText',e.target.value)}/></label>
            <label className="text-xs font-bold uppercase tracking-wider">External source / publication<input className={inputClass} value={draft.source_name || ''} onChange={e => set('source_name',e.target.value)} placeholder="Publication or organisation name"/></label>
            <label className="text-xs font-bold uppercase tracking-wider">Source URL<input type="url" className={inputClass} value={draft.source_url || ''} onChange={e => set('source_url',e.target.value)} placeholder="https://…"/></label>
            <div className="lg:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider">Featured image</label>
              <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
                {draft.featured_image && <img src={draft.featured_image} alt="Featured preview" className="h-28 w-44 object-cover"/>}
                <div className="flex flex-wrap items-center gap-3"><label className="inline-flex cursor-pointer items-center gap-2 border border-[#241A14]/20 bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider"><ImagePlus size={16}/>{uploading ? 'Uploading…' : 'Upload image'}<input type="file" accept="image/*" className="hidden" disabled={uploading} onChange={e => upload(e.target.files?.[0])}/></label><span className="text-xs text-[#82776B]">JPG, PNG or WebP · max 8 MB</span></div>
              </div>
              <input className={inputClass} placeholder="Or paste a public image URL" value={draft.featured_image || ''} onChange={e => set('featured_image',e.target.value)}/>
            </div>
            <label className="text-xs font-bold uppercase tracking-wider lg:col-span-2">Article body <span className="font-normal normal-case text-[#82776B]">(Markdown headings, paragraphs and lists supported)</span><textarea rows={18} className={inputClass + ' font-mono leading-relaxed'} value={draft.body || ''} onChange={e => set('body',e.target.value)} placeholder="Write the complete story here…"/></label>
            <label className="text-xs font-bold uppercase tracking-wider">Event / original story date<input type="date" className={inputClass} value={draft.story_date || ''} onChange={e => set('story_date',e.target.value)}/><span className="mt-1 block text-[11px] font-normal normal-case text-[#82776B]">Use the actual event date or original date of the news. This is the date readers will see.</span></label>
            <label className="text-xs font-bold uppercase tracking-wider">Event end date <span className="font-normal normal-case text-[#82776B]">(optional)</span><input type="date" className={inputClass} value={draft.story_end_date || ''} onChange={e => set('story_end_date',e.target.value)}/></label>
            <label className="text-xs font-bold uppercase tracking-wider">Website publication date & time<input type="datetime-local" className={inputClass} value={draft.published_at ? new Date(new Date(draft.published_at).getTime()-new Date(draft.published_at).getTimezoneOffset()*60000).toISOString().slice(0,16) : ''} onChange={e => set('published_at',e.target.value ? new Date(e.target.value).toISOString() : '')}/><span className="mt-1 block text-[11px] font-normal normal-case text-[#82776B]">Uses Nigeria time. A future date schedules the story.</span></label>
            <div className="flex items-end gap-3"><button onClick={() => setPreview(v=>!v)} className="inline-flex min-h-11 items-center gap-2 border border-[#241A14]/20 px-4 text-xs font-bold uppercase tracking-wider"><Eye size={15}/>{preview ? 'Hide preview' : 'Preview'}</button></div>
            <label className="text-xs font-bold uppercase tracking-wider lg:col-span-2">SEO title<input className={inputClass} value={draft.seo_title || ''} onChange={e => set('seo_title',e.target.value)}/></label>
            <label className="text-xs font-bold uppercase tracking-wider lg:col-span-2">SEO description<textarea rows={2} className={inputClass} value={draft.seo_description || ''} onChange={e => set('seo_description',e.target.value)}/></label>
          </div>
          {preview && <div className="mt-7 border-t border-[#241A14]/15 pt-6"><p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#B65332]">EDITOR PREVIEW</p><h3 className="text-3xl font-bold">{draft.title}</h3><p className="my-3 text-[#73695E]">{draft.excerpt}</p><div className="whitespace-pre-wrap text-sm leading-relaxed">{draft.body}</div></div>}
          <div className="mt-8 flex flex-wrap gap-3 border-t border-[#241A14]/15 pt-6"><button disabled={saving || uploading} onClick={() => save('draft')} className="inline-flex min-h-11 items-center gap-2 border border-[#241A14]/25 px-5 text-xs font-bold uppercase tracking-widest disabled:opacity-50"><Save size={15}/>{saving ? 'Saving…' : 'Save draft'}</button><button disabled={saving || uploading} onClick={() => save('published')} className="min-h-11 bg-[#B65332] px-6 text-xs font-bold uppercase tracking-widest text-white disabled:opacity-50">{saving ? 'Saving…' : 'Publish / Schedule'}</button>{draft.id && <button disabled={saving} onClick={() => save('archived')} className="min-h-11 border border-[#241A14]/25 px-5 text-xs font-bold uppercase tracking-widest">Archive</button>}</div>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-3 sm:flex-row"><label className="flex min-h-11 flex-1 items-center gap-3 border border-[#241A14]/15 bg-white px-4"><Search size={16} className="text-[#82776B]"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search stories…" className="w-full bg-transparent text-sm outline-none"/></label><select value={filter} onChange={e=>setFilter(e.target.value)} className="min-h-11 border border-[#241A14]/15 bg-white px-4 text-xs font-bold uppercase tracking-wider"><option value="all">All statuses</option><option value="draft">Drafts</option><option value="published">Published / Scheduled</option><option value="archived">Archived</option></select><button onClick={load} className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#241A14]/20 px-4 text-xs font-bold uppercase tracking-wider"><RefreshCw size={14}/> Refresh</button></div>
          {loading ? <p className="py-12 text-center text-sm text-[#73695E]">Loading journal stories…</p> : filtered.length === 0 ? <div className="border border-dashed border-[#241A14]/20 py-16 text-center"><p className="font-bold">No stories yet.</p><p className="mt-2 text-sm text-[#73695E]">Create the first Raffia Journal story.</p></div> : <div className="overflow-hidden border border-[#241A14]/15 bg-white">{filtered.map(post=>{const scheduled=post.status==='published' && post.published_at && new Date(post.published_at).getTime()>Date.now();return <div key={post.id} className="flex flex-col gap-4 border-b border-[#241A14]/10 p-4 last:border-0 sm:flex-row sm:items-center"><div className="h-16 w-24 shrink-0 bg-[#E8DECE]">{post.featured_image && <img src={post.featured_image} alt="" className="h-full w-full object-cover"/>}</div><div className="min-w-0 flex-1"><h3 className="truncate font-bold text-[#241A14]">{post.title}</h3><p className="mt-1 text-xs text-[#82776B]">{post.category} · {post.author_name} · {formatJournalDate(post.published_at || post.created_at)}</p></div><span className={`w-fit px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${scheduled ? 'bg-blue-50 text-blue-700' : post.status==='published' ? 'bg-emerald-50 text-emerald-700' : post.status==='archived' ? 'bg-stone-100 text-stone-600' : 'bg-amber-50 text-amber-700'}`}>{scheduled ? 'Scheduled' : post.status}</span><div className="flex gap-2"><button onClick={()=>edit(post)} className="inline-flex items-center gap-2 border border-[#241A14]/15 px-3 py-2 text-xs font-bold"><Pencil size={13}/> Edit</button><button onClick={()=>remove(post)} aria-label={`Delete ${post.title}`} className="border border-red-200 px-3 py-2 text-red-700"><Trash2 size={14}/></button></div></div>})}</div>}
        </>
      )}
    </div>
  );
};
