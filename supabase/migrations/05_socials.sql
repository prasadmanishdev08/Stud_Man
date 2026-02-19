-- Create Social Profiles Table
create table social_profiles (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  platform text not null, -- 'LinkedIn', 'Twitter', 'Instagram', 'Portfolio', 'Other'
  username text not null,
  url text not null,
  created_at timestamptz default now()
);
