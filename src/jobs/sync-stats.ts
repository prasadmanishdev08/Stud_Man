import cron from 'node-cron';
import { CodingStatsService } from '../services/coding-stats.service';
import { supabase } from '../lib/supabase';

const codingStatsService = new CodingStatsService();

/**
 * Sync All Profiles Daily at 00:00
 * Handles multi-platform sync for both LeetCode and GitHub.
 */
cron.schedule('0 0 * * *', async () => {
    console.log('Starting daily multi-platform coding stats sync...');

    try {
        // 1. Fetch all connected coding profiles (LeetCode, GitHub, etc.)
        const { data: profiles, error } = await supabase
            .from('coding_profiles')
            .select('user_id, username, platform');

        if (error) throw error;

        console.log(`Syncing stats for ${profiles?.length || 0} coding profiles...`);

        // 2. Iterate and sync
        if (profiles) {
            for (const profile of profiles) {
                try {
                    console.log(`Syncing ${profile.platform} stats for ${profile.username}...`);
                    await codingStatsService.syncUserStats(
                        profile.user_id,
                        profile.username,
                        profile.platform,
                        supabase
                    );
                    // Small delay to prevent rate limit bursts
                    await new Promise(resolve => setTimeout(resolve, 1000));
                } catch (err) {
                    console.error(`Sync failed for ${profile.username} on ${profile.platform}:`, err);
                }
            }
        }

        console.log('Daily coding stats sync completed.');
    } catch (err) {
        console.error('Critical Cron Error:', err);
    }
});
