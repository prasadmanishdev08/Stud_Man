-- Add GitHub tracking to profiles table
ALTER TABLE "public"."profiles" 
ADD COLUMN IF NOT EXISTS "github_commits" integer DEFAULT 0;
