-- Create Notes Table for Academics (Supabase Storage Version)
drop table if exists notes;

create table notes (
  id uuid default gen_random_uuid() primary key,
  course_id uuid references courses(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  file_url text not null,
  file_name text not null,
  file_type text,
  file_size integer,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table notes enable row level security;

-- Policies for Notes
create policy "Users can view their own notes"
  on notes for select
  using (auth.uid() = user_id);

create policy "Users can insert their own notes"
  on notes for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own notes"
  on notes for update
  using (auth.uid() = user_id);

create policy "Users can delete their own notes"
  on notes for delete
  using (auth.uid() = user_id);

-- Helper index
create index idx_notes_course_id on notes(course_id);
create index idx_notes_user_id on notes(user_id);
