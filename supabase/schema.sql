-- Chạy file này 1 lần trong Supabase: SQL Editor → New query → dán vào → Run.
-- Mỗi người chơi có đúng 1 dòng chứa toàn bộ save game dạng JSON.

create table if not exists public.saves (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.saves enable row level security;

-- Row Level Security: mỗi người chỉ đọc/ghi được save của chính mình.
drop policy if exists "doc save cua minh" on public.saves;
drop policy if exists "tao save cua minh" on public.saves;
drop policy if exists "sua save cua minh" on public.saves;

create policy "doc save cua minh" on public.saves
  for select using (auth.uid() = user_id);
create policy "tao save cua minh" on public.saves
  for insert with check (auth.uid() = user_id);
create policy "sua save cua minh" on public.saves
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
