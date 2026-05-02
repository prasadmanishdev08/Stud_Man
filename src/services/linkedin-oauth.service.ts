// Using native fetch for better compatibility

export class LinkedInOAuthService {
    private clientId: string;
    private clientSecret: string;
    private redirectUri: string;

    constructor() {
        this.clientId = process.env.LINKEDIN_CLIENT_ID || '';
        this.clientSecret = process.env.LINKEDIN_CLIENT_SECRET || '';
        this.redirectUri = `${process.env.BACKEND_URL}/api/auth/linkedin/callback`;
    }

    /**
     * Exchange authorization code for access token
     */
    async exchangeCodeForToken(code: string) {
        const params = new URLSearchParams();
        params.append('grant_type', 'authorization_code');
        params.append('code', code);
        params.append('client_id', this.clientId);
        params.append('client_secret', this.clientSecret);
        params.append('redirect_uri', this.redirectUri);

        const response = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
            method: 'POST',
            body: params,
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(`LinkedIn token exchange failed: ${JSON.stringify(error)}`);
        }

        return await response.json();
    }

    /**
     * Get user profile details using OpenID Connect
     */
    async getUserProfile(accessToken: string) {
        const response = await fetch('https://api.linkedin.com/v2/userinfo', {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch LinkedIn profile');
        }

        const data = await response.json();
        return {
            name: `${data.given_name} ${data.family_name}`,
            picture: data.picture,
            email: data.email,
            sub: data.sub, // unique ID
        };
    }
}
