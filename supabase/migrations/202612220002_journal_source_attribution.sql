alter table public.journal_posts
  add column if not exists source_name text,
  add column if not exists source_url text;
