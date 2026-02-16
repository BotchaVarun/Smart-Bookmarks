-- Create the bookmarks table
create table public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  url text not null,
  created_at timestamp with time zone default timezone('utc', now()) not null
);

-- Enable Row Level Security
alter table public.bookmarks enable row level security;

-- Create Policy: Users can see their own bookmarks
create policy "Users can view their own bookmarks"
on public.bookmarks for select
using (auth.uid() = user_id);

-- Create Policy: Users can insert their own bookmarks
create policy "Users can insert their own bookmarks"
on public.bookmarks for insert
with check (auth.uid() = user_id);

-- Create Policy: Users can delete their own bookmarks
create policy "Users can delete their own bookmarks"
on public.bookmarks for delete
using (auth.uid() = user_id);

-- Enable Realtime
alter publication supabase_realtime add table public.bookmarks;
