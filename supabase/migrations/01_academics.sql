-- Create Semesters Table
create table semesters (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  start_date date,
  end_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create Courses Table
create table courses (
  id uuid default gen_random_uuid() primary key,
  semester_id uuid references semesters(id) on delete cascade not null,
  code text not null,
  name text not null,
  credits integer not null default 3,
  grade text,
  status text check (status in ('Enrolled', 'Completed', 'Dropped')) default 'Enrolled',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table semesters enable row level security;
alter table courses enable row level security;

-- Policies for Semesters
create policy "Users can view their own semesters"
  on semesters for select
  using (auth.uid() = user_id);

create policy "Users can insert their own semesters"
  on semesters for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own semesters"
  on semesters for update
  using (auth.uid() = user_id);

create policy "Users can delete their own semesters"
  on semesters for delete
  using (auth.uid() = user_id);

-- Add user_id to courses for easier RLS
alter table courses add column user_id uuid references auth.users(id) on delete cascade default auth.uid();

create policy "Users can view their own courses"
  on courses for select
  using (auth.uid() = user_id);

create policy "Users can insert their own courses"
  on courses for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own courses"
  on courses for update
  using (auth.uid() = user_id);

create policy "Users can delete their own courses"
  on courses for delete
  using (auth.uid() = user_id);
