-- Add career and skills oriented stats to profiles
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS hustle_heat INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS flames INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS last_login_at TIMESTAMPTZ;

-- Function to handle streak login logic
CREATE OR REPLACE FUNCTION update_hustle_streak(user_uuid UUID)
RETURNS VOID AS $$
DECLARE
    last_login TIMESTAMPTZ;
    current_streak INTEGER;
BEGIN
    SELECT last_login_at, hustle_heat INTO last_login, current_streak 
    FROM profiles 
    WHERE id = user_uuid;

    -- If last login was yesterday, increment streak
    -- If last login was before yesterday, reset streak to 1
    -- If last login was today, do nothing to the streak count
    
    IF last_login IS NULL THEN
        UPDATE profiles SET hustle_heat = 1, last_login_at = NOW() WHERE id = user_uuid;
    ELSIF last_login::date = CURRENT_DATE THEN
        -- Already logged in today, just update the timestamp if needed (optional)
        UPDATE profiles SET last_login_at = NOW() WHERE id = user_uuid;
    ELSIF last_login::date = CURRENT_DATE - INTERVAL '1 day' THEN
        UPDATE profiles SET hustle_heat = hustle_heat + 1, last_login_at = NOW() WHERE id = user_uuid;
    ELSE
        UPDATE profiles SET hustle_heat = 1, last_login_at = NOW() WHERE id = user_uuid;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
