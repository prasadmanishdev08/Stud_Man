import { Request, Response } from 'express';
import { GitHubOAuthService } from '../services/github-oauth.service';
import { supabase } from '../lib/supabase';

const githubOAuthService = new GitHubOAuthService();

export class GitHubAuthController {
    /**
     * GET /api/auth/github
     * Redirects the user to GitHub for authorization
     */
    async redirect(req: Request, res: Response) {
        const clientId = process.env.GITHUB_CLIENT_ID;
        const redirectUri = `${process.env.BACKEND_URL}/api/auth/github/callback`;
        const scope = 'read:user repo'; // Required scopes for profile and repo data

        const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`;

        res.redirect(githubAuthUrl);
    }

    /**
     * GET /api/auth/github/callback
     * Handles the callback from GitHub after authorization
     */
    async callback(req: Request, res: Response) {
        try {
            const { code } = req.query;
            const userId = (req as any).user?.id || req.query.userId; // userId should come from session/JWT

            if (!code || !userId) {
                return res.status(400).json({ error: 'Code and User ID are required' });
            }

            // 1. Exchange code for token
            const tokenData = await githubOAuthService.exchangeCodeForToken(code as string);

            // 2. Get user profile to get the GitHub username
            const profileResponse = await fetch('https://api.github.com/user', {
                headers: {
                    Authorization: `token ${tokenData.access_token}`,
                    'User-Agent': 'StudMan-Platform',
                },
            });
            const githubUser = await profileResponse.json();

            // 3. Upsert into coding_profiles
            const { error: upsertError } = await supabase
                .from('coding_profiles')
                .upsert({
                    user_id: userId,
                    platform: 'github',
                    username: githubUser.login,
                    access_token: tokenData.access_token,
                    refresh_token: tokenData.refresh_token,
                    token_expiry: tokenData.expires_in
                        ? new Date(Date.now() + tokenData.expires_in * 1000).toISOString()
                        : null,
                    connected_at: new Date().toISOString()
                }, { onConflict: 'user_id,platform' });

            if (upsertError) throw upsertError;

            // 4. Redirect back to frontend dashboard
            res.redirect(`${process.env.FRONTEND_URL}/dashboard/socials?success=github_connected`);
        } catch (error: any) {
            console.error('GitHub Auth Callback Error:', error.message);
            res.redirect(`${process.env.FRONTEND_URL}/dashboard/socials?error=github_auth_failed`);
        }
    }
}
