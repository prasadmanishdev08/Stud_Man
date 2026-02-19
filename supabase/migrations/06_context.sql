-- Create Profiles table (if not exists, or extend it)
-- Note: We might have relied on auth.users metadata, but a dedicated table is better for relations.

create table if not exists profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text,
  avatar_url text,
  created_at timestamptz default now()
);

-- Create Student Context table (The "Brain" inputs)
create table student_context (
  user_id uuid references profiles(id) on delete cascade primary key,
  
  -- Academic Context
  current_year int not null check (current_year between 1 and 5),
  semester int not null check (semester between 1 and 10),
  branch text not null, -- e.g. 'Computer Science', 'Electronics'
  university text,
  
  -- Career Goals (The Target)
  target_role text not null, -- e.g. 'Frontend Dev', 'Data Scientist'
  target_companies text[], -- e.g. ['Google', 'Amazon']
  risk_appetite text default 'balanced', -- 'high' (Startups), 'low' (MNCs), 'balanced'
  
  -- AI Settings
  focus_mode text default 'balanced', -- 'academic', 'hustle', 'balanced'
  
  updated_at timestamptz default now()
);

-- Trigger to create profile on signup (if not handled by code)
-- For now, we assume the onboarding flow will insert into student_context.
