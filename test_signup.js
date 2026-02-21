
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase URL or Key');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testSignup() {
    const email = `testuser_${Date.now()}@gmail.com`;
    const password = 'password123';

    console.log(`Attempting signup for ${email}...`);

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: "Test User"
            }
        }
    });

    if (error) {
        console.error('Signup Error:', error.message);
        console.error('Error Details:', error);
    } else {
        console.log('Signup Successful!');
        console.log('User ID:', data.user?.id);
        console.log('Session:', data.session ? 'Session Created' : 'No Session (Email Confirmation Required likely)');
        console.log('Email Confirmed At:', data.user?.email_confirmed_at);
    }
}

testSignup();
