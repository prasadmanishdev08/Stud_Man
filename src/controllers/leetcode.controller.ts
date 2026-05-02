import { Request, Response } from 'express';
import { CodingStatsService } from '../services/coding-stats.service';
import { supabase } from '../lib/supabase'; // Assume a supabase client utility

console.log('Initializing CodingStatsService in leetcode.controller...');
const codingStatsService = new CodingStatsService();
console.log('CodingStatsService initialized.');

console.log('Exporting CodingStatsController...');
export class CodingStatsController {
    /**
     * GET /api/stats/:platform/:username
     */
    async getStats(req: Request, res: Response) {
        try {
            const platform = req.params.platform as string;
            const username = req.params.username as string;
            const userId = (req as any).user?.id; // Assume auth middleware adds user to request

            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const stats = await codingStatsService.getOrSyncStats(userId, username, platform, supabase);

            return res.status(200).json({
                success: true,
                data: stats
            });
        } catch (error: any) {
            console.error('Controller Error:', error.message);
            return res.status(error.message.includes('not found') ? 404 : 500).json({
                success: false,
                error: error.message || 'Internal Server Error'
            });
        }
    }

    /**
     * POST /api/stats/:platform/sync
     * Manually trigger a fresh sync
     */
    async forceSync(req: Request, res: Response) {
        try {
            const platform = req.params.platform as string;
            const username = req.params.username as string;
            const userId = (req as any).user?.id;

            if (!userId || !username) {
                return res.status(400).json({ error: 'Username and Auth required' });
            }

            const stats = await codingStatsService.syncUserStats(userId, username, platform, supabase);

            return res.status(200).json({
                success: true,
                message: 'Stats synced successfully',
                data: stats
            });
        } catch (error: any) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }
}
