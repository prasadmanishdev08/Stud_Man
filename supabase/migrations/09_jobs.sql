create type application_status as enum (
    'Wishlist',
    'Applied',
    'Interview',
    'Offer',
    'Rejected'
);
create type job_priority as enum ('Low', 'Medium', 'High');
create table applications (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references auth.users(id) on delete cascade not null,
    company_name text not null,
    job_title text not null,
    status application_status default 'Wishlist',
    priority job_priority default 'Medium',
    location text,
    salary_range text,
    job_url text,
    notes text,
    applied_date date,
    interview_date timestamptz,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);
alter table applications enable row level security;
create policy "Users can view their own applications" on applications for
select using (auth.uid() = user_id);
create policy "Users can insert their own applications" on applications for
insert with check (auth.uid() = user_id);
create policy "Users can update their own applications" on applications for
update using (auth.uid() = user_id);
create policy "Users can delete their own applications" on applications for delete using (auth.uid() = user_id);