import { Router } from 'express';
import { GitHubAuthController } from '../controllers/github-auth.controller';
import { CodingStatsController } from '../controllers/coding-stats.controller';

const router = Router();
const githubAuthController = new GitHubAuthController();
const codingStatsController = new CodingStatsController();

// Auth Routes
router.get('/auth', (req, res) => githubAuthController.redirect(req, res));
router.get('/auth/callback', (req, res) => githubAuthController.callback(req, res));

// Data Routes
router.get('/profile/:username', (req, res) => codingStatsController.getStats(req, res));
router.get('/repos', (req, res) => codingStatsController.getGitHubRepos(req, res));

export default router;
