import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { CodingStatsController } from '../controllers/leetcode.controller';

const router = Router();
const leetcodeController = new CodingStatsController();

/**
 * Rate Limiter: Prevent abuse of the LeetCode fetching endpoint.
 * Max 10 requests per 15 minutes per user/IP.
 */
const leetcodeRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { error: 'Too many requests, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
});

// GET stats (with caching logic inside service)
router.get('/:username', leetcodeRateLimiter, leetcodeController.getStats);

// POST force sync
router.post('/sync', leetcodeRateLimiter, leetcodeController.forceSync);

export default router;
