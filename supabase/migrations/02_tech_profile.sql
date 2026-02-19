-- Create Skills Table
create table skills (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  category text not null, -- e.g., 'Frontend', 'Backend', 'Tools'
  proficiency integer check (proficiency >= 1 and proficiency <= 100), -- 1-100 scale
  created_at timestamptz default now()
);

-- Create Projects Table
create table projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  description text,
  technologies text[], -- Array of strings
  demo_url text,
  repo_url text,
  image_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table skills enable row level security;
alter table projects enable row level security;

-- Policies for Skills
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

-- Policies for Projects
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
