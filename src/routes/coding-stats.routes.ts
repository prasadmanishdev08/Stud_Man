import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { CodingStatsController } from '../controllers/coding-stats.controller';

const router = Router();
const codingStatsController = new CodingStatsController();

/**
 * Rate Limiter: Prevent abuse of the stats fetching endpoint.
 * Max 10 requests per 15 minutes per user/IP.
 */
const statsRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { error: 'Too many requests, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
});

// GET stats (with caching logic inside service)
router.get('/:platform/:username', statsRateLimiter, codingStatsController.getStats);

// POST force sync
router.post('/:platform/sync', statsRateLimiter, codingStatsController.forceSync);

export default router;
