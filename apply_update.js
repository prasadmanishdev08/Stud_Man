const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Read .env.local manually
const envPath = path.resolve(__dirname, '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) env[key.trim()] = value.trim();
});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function updateLeetCodeLink(newUrl) {
    try {
        // 1. Fetch all LeetCode profiles
        const { data: profiles, error: fetchError } = await supabase
            .from('social_profiles')
            .select('*')
            .eq('platform', 'LeetCode');

        if (fetchError) throw fetchError;

        if (profiles && profiles.length > 0) {
            // For this specific case, we'll update the first one found or all of them if the user only has one
            for (const profile of profiles) {
                console.log(`Updating profile for user ${profile.user_id} to ${newUrl}...`);
                const { error: updateError } = await supabase
                    .from('social_profiles')
                    .update({ url: newUrl })
                    .eq('id', profile.id);

                if (updateError) throw updateError;
            }
            console.log('Successfully updated LeetCode profile(s).');
        } else {
            console.log('No existing LeetCode profile found to update.');
        }
    } catch (error) {
        console.error('Update failed:', error);
    }
}

updateLeetCodeLink('https://leetcode.com/prasadmanishus8910/');
