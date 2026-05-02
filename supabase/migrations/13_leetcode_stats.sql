-- Create coding_profiles table
CREATE TABLE IF NOT EXISTS public.coding_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    platform TEXT NOT NULL, -- e.g., 'leetcode'
    username TEXT NOT NULL,
    connected_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, platform)
);

-- Create coding_stats table
CREATE TABLE IF NOT EXISTS public.coding_stats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    platform TEXT NOT NULL,
    total_solved INTEGER DEFAULT 0,
    easy_count INTEGER DEFAULT 0,
    medium_count INTEGER DEFAULT 0,
    hard_count INTEGER DEFAULT 0,
    ranking INTEGER,
    contest_rating NUMERIC(10, 2),
    last_synced TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, platform)
);

-- Enable RLS
ALTER TABLE public.coding_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coding_stats ENABLE ROW LEVEL SECURITY;

-- Policies for coding_profiles
CREATE POLICY "Users can view their own coding profiles"
    ON public.coding_profiles FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own coding profiles"
    ON public.coding_profiles FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own coding profiles"
    ON public.coding_profiles FOR DELETE
    USING (auth.uid() = user_id);

-- Policies for coding_stats
CREATE POLICY "Users can view their own coding stats"
    ON public.coding_stats FOR SELECT
    USING (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_coding_profiles_user_id ON public.coding_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_coding_stats_user_id ON public.coding_stats(user_id);
CREATE INDEX IF NOT EXISTS idx_coding_stats_last_synced ON public.coding_stats(last_synced);
