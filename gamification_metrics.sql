-- Add metrics to profiles
ALTER TABLE "public"."profiles" 
ADD COLUMN IF NOT EXISTS "flames" integer DEFAULT 0,
ADD COLUMN IF NOT EXISTS "hustle_heat" integer DEFAULT 0,
ADD COLUMN IF NOT EXISTS "last_active_date" timestamp with time zone;

-- Create RPC to handle streak updates logic securely on DB side
CREATE OR REPLACE FUNCTION update_hustle_streak(user_uuid uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    last_active timestamptz;
    today_start timestamptz;
    yesterday_start timestamptz;
    current_flames int;
    current_heat int;
BEGIN
    -- Get current state
    SELECT last_active_date, flames, hustle_heat 
    INTO last_active, current_flames, current_heat
    FROM profiles 
    WHERE id = user_uuid;

    -- Define time boundaries based on UTC
    today_start := date_trunc('day', now());
    yesterday_start := today_start - interval '1 day';

    IF last_active IS NULL THEN
        -- First time ever logging in / updating streak
        UPDATE profiles SET 
            flames = 1,
            last_active_date = now()
        WHERE id = user_uuid;
    ELSIF last_active >= today_start THEN
        -- Already updated today, do nothing to streak, just update last seen time
        UPDATE profiles SET 
            last_active_date = now()
        WHERE id = user_uuid;
    ELSIF last_active >= yesterday_start AND last_active < today_start THEN
        -- Last active was yesterday: Streak continues!
        UPDATE profiles SET 
            flames = current_flames + 1,
            last_active_date = now()
        WHERE id = user_uuid;
    ELSE
        -- Last active was before yesterday: Streak broken
        UPDATE profiles SET 
            flames = 1, 
            -- Penalize hustle heat for large gaps (-10 per day missed roughly)
            hustle_heat = GREATEST(0, current_heat - 10),
            last_active_date = now()
        WHERE id = user_uuid;
    END IF;
END;
$$;
