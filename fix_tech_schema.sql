-- Fix Skills Table 
ALTER TABLE skills DROP COLUMN IF EXISTS proficiency;
ALTER TABLE skills ADD COLUMN IF NOT EXISTS level text check (level in ('Beginner', 'Intermediate', 'Advanced', 'Expert')) default 'Beginner';
ALTER TABLE skills ADD COLUMN IF NOT EXISTS verified boolean default false;

-- Fix Projects Table
ALTER TABLE projects RENAME COLUMN title TO name;
ALTER TABLE projects RENAME COLUMN technologies TO tech_stack;
ALTER TABLE projects RENAME COLUMN demo_url TO live_url;
ALTER TABLE projects RENAME COLUMN repo_url TO github_url;

-- IMPORTANT: Reload PostgREST schema cache so the API recognizes the new columns instantly!
NOTIFY pgrst, 'reload schema';
