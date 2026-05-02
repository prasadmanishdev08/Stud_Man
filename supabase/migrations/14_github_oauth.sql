    -- Update coding_profiles to support OAuth tokens
    ALTER TABLE public.coding_profiles 
    ADD COLUMN IF NOT EXISTS access_token TEXT,
    ADD COLUMN IF NOT EXISTS refresh_token TEXT,
    ADD COLUMN IF NOT EXISTS token_expiry TIMESTAMPTZ;

    -- Create github_contributions table
    CREATE TABLE IF NOT EXISTS public.github_contributions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
        date DATE NOT NULL,
        count INTEGER DEFAULT 0,
        synced_at TIMESTAMPTZ DEFAULT NOW(),
        UNIQUE(user_id, date)
    );

    -- Enable RLS for contributions
    ALTER TABLE public.github_contributions ENABLE ROW LEVEL SECURITY;

    -- Policies for github_contributions
    CREATE POLICY "Users can view their own github contributions"
        ON public.github_contributions FOR SELECT
        USING (auth.uid() = user_id);

    -- Indexes for performance
    CREATE INDEX IF NOT EXISTS idx_github_contrib_user_id ON public.github_contributions(user_id);
    CREATE INDEX IF NOT EXISTS idx_github_contrib_date ON public.github_contributions(date);
