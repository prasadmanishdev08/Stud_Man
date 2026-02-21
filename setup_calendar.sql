-- Run this in your Supabase SQL Editor:

CREATE TABLE calendar_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  type TEXT DEFAULT 'event', -- 'event' or 'reminder'
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE calendar_events ENABLE ROW LEVEL SECURITY;

-- Create Policies
CREATE POLICY "Users can manage their own calendar events"
ON calendar_events
FOR ALL
USING (auth.uid() = user_id);
