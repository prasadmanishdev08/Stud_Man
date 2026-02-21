-- Create resume_analyses table
CREATE TABLE IF NOT EXISTS resume_analyses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    resume_url TEXT NOT NULL,
    ats_score INTEGER NOT NULL,
    feedback JSONB NOT NULL, -- Array of improvements [{category: string, suggestion: string, priority: string}]
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE resume_analyses ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view their own resume analyses" 
ON resume_analyses FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own resume analyses" 
ON resume_analyses FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own resume analyses" 
ON resume_analyses FOR DELETE 
USING (auth.uid() = user_id);
