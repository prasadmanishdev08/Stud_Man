-- Add Instagram URL to profiles
ALTER TABLE "public"."profiles" 
ADD COLUMN IF NOT EXISTS "instagram_url" text;

-- Create Posts Table
CREATE TABLE IF NOT EXISTS "public"."user_posts" (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    image_url text NOT NULL,
    caption text,
    created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS for Posts
ALTER TABLE "public"."user_posts" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all posts" ON "public"."user_posts"
    FOR SELECT USING (true);

CREATE POLICY "Users can insert their own posts" ON "public"."user_posts"
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own posts" ON "public"."user_posts"
    FOR DELETE USING (auth.uid() = user_id);

-- Create Achievements Table
CREATE TABLE IF NOT EXISTS "public"."achievements" (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    title text NOT NULL,
    description text,
    date timestamp with time zone DEFAULT now(),
    created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS for Achievements
ALTER TABLE "public"."achievements" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all achievements" ON "public"."achievements"
    FOR SELECT USING (true);

CREATE POLICY "Users can create their own achievements" ON "public"."achievements"
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own achievements" ON "public"."achievements"
    FOR DELETE USING (auth.uid() = user_id);

-- Instructions: 
-- You must also create a Storage Bucket named 'post_images' in your Supabase Dashboard
-- Make sure the bucket is marked as 'Public' so images can be viewed.
