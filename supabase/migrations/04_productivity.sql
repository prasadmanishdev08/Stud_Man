-- Create Todos Table
create table todos (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  description text,
  is_completed boolean default false,
  priority text default 'medium', -- 'low', 'medium', 'high', 'urgent'
  due_date timestamptz,
  list_type text default 'inbox', -- 'inbox', 'work', 'personal'
  created_at timestamptz default now()
);

-- Create Events Table (for Calendar)
create table events (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  start_time timestamptz not null,
  end_time timestamptz not null,
  description text,
  location text,
  is_google_event boolean default false, -- flag if we ever sync
  created_at timestamptz default now()
);
