import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseServiceKey = process.env.SUPABASE_ANON_KEY || ''

console.log('Supabase URL present:', !!supabaseUrl);
console.log('Supabase Key present:', !!supabaseServiceKey);

if (!supabaseUrl || !supabaseServiceKey) {
    console.warn('Supabase credentials missing! Client might not work.');
}

export const supabase = createClient(supabaseUrl, supabaseServiceKey)
