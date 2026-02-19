-- Create Job Applications Table
create table job_applications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  company_name text not null,
  role text not null,
  status text check (status in ('Wishlist', 'Applied', 'Interviewing', 'Offer', 'Rejected')) default 'Wishlist',
  applied_date date,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table job_applications enable row level security;

-- Policies
create policy "Users can view their own job applications"
  on job_applications for select
  using (auth.uid() = user_id);

create policy "Users can insert their own job applications"
  on job_applications for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own job applications"
  on job_applications for update
  using (auth.uid() = user_id);

create policy "Users can delete their own job applications"
  on job_applications for delete
  using (auth.uid() = user_id);
