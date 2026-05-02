-- Add DSA solving tracking to profiles table
ALTER TABLE "public"."profiles" 
ADD COLUMN IF NOT EXISTS "dsa_solved" integer DEFAULT 0;
