-- Financial Freedom Blueprint participant progress
-- Run this in the Supabase SQL Editor after creating your Supabase project.
create table if not exists public.participant_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  section_id text not null check (section_id in ('intro','step-1','step-2','step-3','step-4','step-5','step-6','step-7')),
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, section_id)
);

alter table public.participant_progress enable row level security;

drop policy if exists "Participants can view their own progress" on public.participant_progress;
create policy "Participants can view their own progress"
  on public.participant_progress for select
  using (auth.uid() = user_id);

drop policy if exists "Participants can insert their own progress" on public.participant_progress;
create policy "Participants can insert their own progress"
  on public.participant_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Participants can update their own progress" on public.participant_progress;
create policy "Participants can update their own progress"
  on public.participant_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, update on public.participant_progress to authenticated;
