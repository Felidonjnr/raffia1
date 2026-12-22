export const JOURNAL_CATEGORIES = [
  'Raffia Legacy Updates',
  'Culture & Heritage',
  'People & Makers',
  'Raffia Economy',
  'Events & Opportunities',
  'Research & Innovation',
] as const;

export type JournalPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  tags: string[];
  featured_image: string | null;
  author_name: string;
  status: 'draft' | 'published' | 'archived';
  published_at: string | null;
  created_at: string;
  updated_at: string;
  seo_title?: string | null;
  seo_description?: string | null;
  source_name?: string | null;
  source_url?: string | null;
  story_date?: string | null;
  story_end_date?: string | null;
};

export const formatJournalDate = (value?: string | null) => {
  if (!value) return 'Date to be announced';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date to be announced';
  return new Intl.DateTimeFormat('en-NG', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Lagos',
  }).format(date);
};

export const journalSlug = (value: string) =>
  value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 100);

export const journalExcerpt = (value: string, max = 180) => {
  const clean = value.replace(/[#>*_`~\[\]()]/g, '').replace(/\s+/g, ' ').trim();
  return clean.length > max ? clean.slice(0, max).trimEnd() + '…' : clean;
};

export const formatJournalStoryDate = (value?: string | null, endValue?: string | null, fallback?: string | null) => {
  const format = (raw: string) => {
    const date = new Date(/^\\d{4}-\\d{2}-\\d{2}$/.test(raw) ? raw + 'T12:00:00Z' : raw);
    return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
  };
  const start = value ? format(value) : '';
  const end = endValue ? format(endValue) : '';
  if (start && end) return start + ' – ' + end;
  if (start) return start;
  return formatJournalDate(fallback);
};
