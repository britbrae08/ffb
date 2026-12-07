begin;
create table if not exists public.ffb_study_items (
 user_id uuid not null references auth.users(id) on delete cascade,
 id uuid not null,
 section_id text not null check (section_id in ('intro','step-1','step-2','step-3','step-4','step-5','step-6','step-7')),
 topic_id text not null check (topic_id ~ '^topic-[0-9]+$'),
 kind text not null check (kind in ('highlight','note','bookmark')),
 start_offset integer not null check (start_offset >= 0),
 end_offset integer not null check (end_offset >= start_offset),
 quote text not null default '' check (length(quote)<=20000),
 color text not null default 'yellow' check (color in ('yellow','green','pink','blue')),
 note text not null default '' check (length(note)<=10000),
 updated_at timestamptz not null default now(),
 primary key(user_id,id)
);
create table if not exists public.ffb_reading_position (
 user_id uuid not null references auth.users(id) on delete cascade primary key,
 section_id text not null check (section_id in ('intro','step-1','step-2','step-3','step-4','step-5','step-6','step-7')),
 topic_id text not null check (topic_id ~ '^topic-[0-9]+$'),
 scroll_offset integer not null default 0 check (scroll_offset>=0),
 updated_at timestamptz not null default now()
);
alter table public.ffb_study_items enable row level security;
alter table public.ffb_reading_position enable row level security;
revoke all on public.ffb_study_items, public.ffb_reading_position from public, anon;
grant select,insert,update,delete on public.ffb_study_items,public.ffb_reading_position to authenticated;
drop policy if exists "Own study items" on public.ffb_study_items;
create policy "Own study items" on public.ffb_study_items for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
drop policy if exists "Own reading position" on public.ffb_reading_position;
create policy "Own reading position" on public.ffb_reading_position for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
commit;