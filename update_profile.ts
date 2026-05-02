import { supabase } from './src/lib/supabase.ts';

async function updateLeetCodeLink(newUrl) {
    try {
        // 1. Find the existing LeetCode profile
        const { data: profiles, error: fetchError } = await supabase
            .from('social_profiles')
            .select('*')
            .eq('platform', 'LeetCode');

        if (fetchError) throw fetchError;

        if (profiles && profiles.length > 0) {
            const profile = profiles[0];
            console.log(`Found profile for user ${profile.user_id}. Updating URL to ${newUrl}...`);

            // 2. Update the URL
            const { error: updateError } = await supabase
                .from('social_profiles')
                .update({ url: newUrl })
                .eq('id', profile.id);

            if (updateError) throw updateError;
            console.log('Successfully updated LeetCode profile link.');
        } else {
            console.log('No existing LeetCode profile found to update.');
        }
    } catch (error) {
        console.error('Update failed:', error);
    }
}

updateLeetCodeLink('https://leetcode.com/prasadmanishus8910/');
