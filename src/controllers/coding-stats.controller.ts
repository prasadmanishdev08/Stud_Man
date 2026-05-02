import { Request, Response } from 'express';
import { CodingStatsService } from '../services/coding-stats.service';
import { supabase } from '../lib/supabase';

const codingStatsService = new CodingStatsService();

export class CodingStatsController {
    /**
     * GET /api/stats/:platform/:username
     */
    async getStats(req: Request, res: Response) {
        try {
            const platform = req.params.platform as string;
            const username = req.params.username as string;
            const userId = (req as any).user?.id || (req.query.userId as string);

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

    async forceSync(req: Request, res: Response) {
        try {
            const platform = req.params.platform as string;
            const username = req.params.username as string;
            const userId = (req as any).user?.id || (req.query.userId as string);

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

    /**
     * GET /api/stats/github/contributions
     */
    async getGitHubStats(req: Request, res: Response) {
        try {
            const userId = (req as any).user?.id || (req.query.userId as string);

            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const contributions = await codingStatsService.getGitHubContributions(userId, supabase);

            return res.status(200).json({
                success: true,
                data: contributions
            });
        } catch (error: any) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }

    /**
     * GET /api/stats/github/repos
     */
    async getGitHubRepos(req: Request, res: Response) {
        try {
            const userId = (req as any).user?.id || (req.query.userId as string);

            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            // TODO: Implement repo fetching in service
            return res.status(200).json({
                success: true,
                data: [],
                message: 'Repository fetching not yet implemented'
            });
        } catch (error: any) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }
}
