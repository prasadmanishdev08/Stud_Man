-- Skills Table
create table skills (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  category text check (category in ('Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Languages', 'Tools', 'Other')) default 'Other',
  level text check (level in ('Beginner', 'Intermediate', 'Advanced', 'Expert')) default 'Beginner',
  verified boolean default false,
  created_at timestamptz default now()
);

alter table skills enable row level security;

create policy "Users can view their own skills"
  on skills for select
  using (auth.uid() = user_id);

create policy "Users can insert their own skills"
  on skills for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own skills"
  on skills for update
  using (auth.uid() = user_id);

create policy "Users can delete their own skills"
  on skills for delete
  using (auth.uid() = user_id);

-- Projects Table
create table projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  description text,
  tech_stack text[], -- Array of strings e.g. ['React', 'Node.js']
  github_url text,
  live_url text,
  image_url text,
  created_at timestamptz default now()
);

alter table projects enable row level security;

create policy "Users can view their own projects"
  on projects for select
  using (auth.uid() = user_id);

create policy "Users can insert their own projects"
  on projects for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own projects"
  on projects for update
  using (auth.uid() = user_id);

create policy "Users can delete their own projects"
  on projects for delete
  using (auth.uid() = user_id);

-- GitHub Stats Cache (optional but good for performace/rate limits)
create table github_stats (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references auth.users(id) on delete cascade not null unique,
    username text,
    avatar_url text,
    repos_count int default 0,
    followers_count int default 0,
    following_count int default 0,
    contributions_last_year int default 0,
    top_languages jsonb,
    last_synced timestamptz default now()
);

alter table github_stats enable row level security;

create policy "Users can view their own github stats"
  on github_stats for select
  using (auth.uid() = user_id);

create policy "Users can manage their own github stats"
  on github_stats for all
  using (auth.uid() = user_id);
