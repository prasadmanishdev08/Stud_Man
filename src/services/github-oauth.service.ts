/**
 * GitHubOAuthService
 * Handles the OAuth 2.0 flow for GitHub.
 */
export class GitHubOAuthService {
    private static readonly CLIENT_ID = process.env.GITHUB_CLIENT_ID;
    private static readonly CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET;
    private static readonly TOKEN_URL = 'https://github.com/login/oauth/access_token';

    /**
     * Exchanges a temporary code for a permanent access token
     */
    async exchangeCodeForToken(code: string) {
        try {
            const response = await fetch(GitHubOAuthService.TOKEN_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    client_id: GitHubOAuthService.CLIENT_ID,
                    client_secret: GitHubOAuthService.CLIENT_SECRET,
                    code,
                }),
            });

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error_description || data.error);
            }

            return {
                access_token: data.access_token,
                refresh_token: data.refresh_token,
                expires_in: data.expires_in,
                token_type: data.token_type,
                scope: data.scope,
            };
        } catch (error: any) {
            console.error('GitHub Token Exchange Failed:', error.message);
            throw error;
        }
    }

    /**
     * Refreshes an expired access token
     */
    async refreshAccessToken(refreshToken: string) {
        try {
            const response = await fetch(GitHubOAuthService.TOKEN_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    client_id: GitHubOAuthService.CLIENT_ID,
                    client_secret: GitHubOAuthService.CLIENT_SECRET,
                    grant_type: 'refresh_token',
                    refresh_token: refreshToken,
                }),
            });

            const data = await response.json();
            return data;
        } catch (error: any) {
            console.error('GitHub Token Refresh Failed:', error.message);
            throw error;
        }
    }
}
