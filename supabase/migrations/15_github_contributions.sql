-- 1. Remove old repository table (no longer needed)
DROP TABLE IF EXISTS public.github_repositories;

-- 2. Create github_contributions table for heatmap data
CREATE TABLE IF NOT EXISTS public.github_contributions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    count INTEGER DEFAULT 0,
    synced_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, date)
);

-- 3. Enable RLS
ALTER TABLE public.github_contributions ENABLE ROW LEVEL SECURITY;

-- 4. Policies
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view their own github contributions') THEN
        CREATE POLICY "Users can view their own github contributions"
            ON public.github_contributions FOR SELECT
            USING (auth.uid() = user_id);
    END IF;
END $$;

-- 5. Indexes
CREATE INDEX IF NOT EXISTS idx_github_contrib_user_id ON public.github_contributions(user_id);
CREATE INDEX IF NOT EXISTS idx_github_contrib_date ON public.github_contributions(date);
