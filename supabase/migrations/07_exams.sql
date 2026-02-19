-- Create Exams Table
create table exams (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  course_id uuid references courses(id) on delete cascade not null,
  name text not null, -- e.g. "Mid Term", "Finals"
  date timestamptz not null,
  weightage integer default 0, -- percent
  status text check (status in ('Upcoming', 'Completed')) default 'Upcoming',
  created_at timestamptz default now()
);

-- Enable RLS
alter table exams enable row level security;

-- Policies
create policy "Users can view their own exams"
  on exams for select
  using (auth.uid() = user_id);

create policy "Users can manage their own exams"
  on exams for all
  using (auth.uid() = user_id);
