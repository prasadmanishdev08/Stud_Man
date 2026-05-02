-- Update Social Profiles Table
alter table social_profiles add column if not exists is_public boolean default true;

-- Update platform comments with recommended list
comment on column social_profiles.platform is 'Platforms: LinkedIn, GitHub, Twitter, Portfolio, Kaggle, LeetCode, CodeChef, HackerRank, Behance, Dribbble, Other';
