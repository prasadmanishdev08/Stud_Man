import { Request, Response } from 'express';
import { LinkedInOAuthService } from '../services/linkedin-oauth.service';
import { supabase } from '../lib/supabase';

const linkedinOAuthService = new LinkedInOAuthService();

export class LinkedInAuthController {
    /**
     * GET /api/auth/linkedin
     * Redirects the user to LinkedIn for authorization
     */
    async redirect(req: Request, res: Response) {
        const clientId = process.env.LINKEDIN_CLIENT_ID;
        const redirectUri = `${process.env.BACKEND_URL}/api/auth/linkedin/callback`;
        const scope = 'openid profile email'; // Standard OpenID Connect scopes

        const linkedinAuthUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`;

        res.redirect(linkedinAuthUrl);
    }

    /**
     * GET /api/auth/linkedin/callback
     * Handles the callback from LinkedIn after authorization
     */
    async callback(req: Request, res: Response) {
        try {
            const { code } = req.query;
            const userId = (req as any).user?.id || req.query.userId;

            if (!code || !userId) {
                return res.status(400).json({ error: 'Code and User ID are required' });
            }

            // 1. Exchange code for token
            const tokenData = await linkedinOAuthService.exchangeCodeForToken(code as string);

            // 2. Get user profile
            const linkedinUser = await linkedinOAuthService.getUserProfile(tokenData.access_token);

            // 3. Upsert into coding_profiles
            // Note: Storing 'linkedin' as the platform
            const { error: upsertError } = await supabase
                .from('coding_profiles')
                .upsert({
                    user_id: userId,
                    platform: 'linkedin',
                    username: linkedinUser.name, // Use name as username for LinkedIn
                    access_token: tokenData.access_token,
                    refresh_token: tokenData.refresh_token || null,
                    token_expiry: tokenData.expires_in
                        ? new Date(Date.now() + tokenData.expires_in * 1000).toISOString()
                        : null,
                    connected_at: new Date().toISOString()
                }, { onConflict: 'user_id,platform' });

            if (upsertError) throw upsertError;

            // 4. Redirect back to frontend dashboard
            res.redirect(`${process.env.FRONTEND_URL}/dashboard/socials?success=linkedin_connected`);
        } catch (error: any) {
            console.error('LinkedIn Auth Callback Error:', error.message);
            res.redirect(`${process.env.FRONTEND_URL}/dashboard/socials?error=linkedin_auth_failed`);
        }
    }
}
