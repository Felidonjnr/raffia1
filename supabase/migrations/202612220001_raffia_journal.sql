-- Raffia Legacy News & Journal
create table if not exists public.journal_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null,
  body text not null,
  category text not null default 'Raffia Legacy Updates',
  tags text[] not null default '{}',
  featured_image text,
  author_name text not null default 'Raffia Legacy Editorial',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists journal_posts_publication_idx
  on public.journal_posts (status, published_at desc);
create index if not exists journal_posts_category_idx
  on public.journal_posts (category, published_at desc);
create index if not exists journal_posts_tags_idx
  on public.journal_posts using gin (tags);

create or replace function public.set_journal_post_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists journal_posts_set_updated_at on public.journal_posts;
create trigger journal_posts_set_updated_at
before update on public.journal_posts
for each row execute function public.set_journal_post_updated_at();

alter table public.journal_posts enable row level security;
revoke all on public.journal_posts from anon, authenticated;
grant select on public.journal_posts to anon, authenticated;
grant insert, update, delete on public.journal_posts to authenticated;

drop policy if exists "Public can read published journal posts" on public.journal_posts;
create policy "Public can read published journal posts"
on public.journal_posts for select to anon, authenticated
using (status = 'published' and published_at is not null and published_at <= now());

drop policy if exists "Editors can read all journal posts" on public.journal_posts;
create policy "Editors can read all journal posts"
on public.journal_posts for select to authenticated
using (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.role in ('admin','editor')
));

drop policy if exists "Editors can create journal posts" on public.journal_posts;
create policy "Editors can create journal posts"
on public.journal_posts for insert to authenticated
with check (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.role in ('admin','editor')
));

drop policy if exists "Editors can update journal posts" on public.journal_posts;
create policy "Editors can update journal posts"
on public.journal_posts for update to authenticated
using (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.role in ('admin','editor')
))
with check (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.role in ('admin','editor')
));

drop policy if exists "Editors can delete journal posts" on public.journal_posts;
create policy "Editors can delete journal posts"
on public.journal_posts for delete to authenticated
using (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.role in ('admin','editor')
));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('journal-media', 'journal-media', true, 8388608, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public = true, file_size_limit = 8388608,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif'];

drop policy if exists "Public can view journal media" on storage.objects;
create policy "Public can view journal media"
on storage.objects for select to public
using (bucket_id = 'journal-media');

drop policy if exists "Editors can upload journal media" on storage.objects;
create policy "Editors can upload journal media"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'journal-media' and exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','editor')
  )
);

drop policy if exists "Editors can update journal media" on storage.objects;
create policy "Editors can update journal media"
on storage.objects for update to authenticated
using (
  bucket_id = 'journal-media' and exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','editor')
  )
)
with check (
  bucket_id = 'journal-media' and exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','editor')
  )
);

drop policy if exists "Editors can delete journal media" on storage.objects;
create policy "Editors can delete journal media"
on storage.objects for delete to authenticated
using (
  bucket_id = 'journal-media' and exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','editor')
  )
);
