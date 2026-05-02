import { GitHubOAuthService } from './github-oauth.service';

const githubOAuth = new GitHubOAuthService();

interface PlatformStats {
    total_solved: number;
    easy_count?: number;
    medium_count?: number;
    hard_count?: number;
    ranking?: number;
    contest_rating?: number;
}

interface Repository {
    name: string;
    full_name: string;
    description: string;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
    visibility: string;
    updated_at: string;
}

interface ContributionDay {
    date: string;
    count: number;
}

export class CodingStatsService {
    /**
     * Main entry point to get or sync stats for a user on a specific platform
     */
    async getOrSyncStats(userId: string, username: string, platform: string, supabase: any) {
        // 1. Check if we have recent stats in DB
        const { data: existingStats, error } = await supabase
            .from('coding_stats')
            .select('*')
            .eq('user_id', userId)
            .eq('platform', platform.toLowerCase())
            .single();

        if (existingStats) {
            const lastSynced = new Date(existingStats.last_synced);
            const hoursSinceSync = (new Date().getTime() - lastSynced.getTime()) / (1000 * 60 * 60);

            // Caching logic: Return DB stats if synced in last 24h
            if (hoursSinceSync < 24) {
                return existingStats;
            }
        }

        // 2. Cache miss or stale data: Fetch fresh from platform
        return this.syncUserStats(userId, username, platform.toLowerCase(), supabase);
    }

    async getGitHubContributions(userId: string, supabase: any): Promise<ContributionDay[]> {
        const { data, error } = await supabase
            .from('github_contributions')
            .select('date, count')
            .eq('user_id', userId)
            .order('date', { ascending: true });

        if (error) throw error;
        return data || [];
    }

    /**
     * Routes the fetch request to the correct platform fetcher
     */
    async syncUserStats(userId: string, username: string, platform: string, supabase: any) {
        try {
            let stats: PlatformStats;

            switch (platform) {
                case 'leetcode':
                    stats = await this.fetchLeetCodeStats(username);
                    break;
                case 'github':
                    // 1. Get token if available
                    const { data: profile } = await supabase
                        .from('coding_profiles')
                        .select('access_token, refresh_token, token_expiry')
                        .eq('user_id', userId)
                        .eq('platform', 'github')
                        .single();

                    let token = profile?.access_token;

                    // 2. Check if token needs refresh
                    if (profile?.refresh_token && profile?.token_expiry) {
                        const expiry = new Date(profile.token_expiry);
                        if (expiry.getTime() < Date.now() + 300000) { // 5 min buffer
                            console.log('Refreshing GitHub token...');
                            const newTokenData = await githubOAuth.refreshAccessToken(profile.refresh_token);
                            token = newTokenData.access_token;

                            // Update DB with new token
                            await supabase
                                .from('coding_profiles')
                                .update({
                                    access_token: token,
                                    refresh_token: newTokenData.refresh_token,
                                    token_expiry: newTokenData.expires_in
                                        ? new Date(Date.now() + newTokenData.expires_in * 1000).toISOString()
                                        : null
                                })
                                .eq('user_id', userId)
                                .eq('platform', 'github');
                        }
                    }

                    stats = await this.fetchGitHubStats(username, token);
                    // Sync contributions for GitHub instead of repositories
                    await this.syncGitHubContributions(userId, username, supabase, token);
                    break;
                default:
                    throw new Error(`Platform ${platform} not supported yet.`);
            }

            const dbRecord = {
                user_id: userId,
                platform,
                ...stats,
                last_synced: new Date().toISOString(),
            };

            // 3. Upsert into database
            const { data, error: upsertError } = await supabase
                .from('coding_stats')
                .upsert(dbRecord, { onConflict: 'user_id,platform' })
                .select()
                .single();

            if (upsertError) throw upsertError;

            return data;
        } catch (error) {
            console.error(`${platform} sync failed for ${username}:`, error);
            throw error;
        }
    }

    private async fetchLeetCodeStats(username: string): Promise<PlatformStats> {
        const LEETCODE_URL = 'https://leetcode.com/graphql';
        const query = `
      query userStats($username: String!) {
        matchedUser(username: $username) {
          submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
            }
          }
          profile {
            ranking
          }
        }
        userContestRanking(username: $username) {
          rating
        }
      }
    `;

        const response = await fetch(LEETCODE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Referer': 'https://leetcode.com',
            },
            body: JSON.stringify({ query, variables: { username } }),
        });

        const result = await response.json();
        if (result.errors || !result.data.matchedUser) {
            throw new Error(`LeetCode profile not found for: ${username}`);
        }

        const { matchedUser, userContestRanking } = result.data;
        const acStats = matchedUser.submitStatsGlobal.acSubmissionNum;

        return {
            total_solved: acStats.find((s: any) => s.difficulty === 'All')?.count || 0,
            easy_count: acStats.find((s: any) => s.difficulty === 'Easy')?.count || 0,
            medium_count: acStats.find((s: any) => s.difficulty === 'Medium')?.count || 0,
            hard_count: acStats.find((s: any) => s.difficulty === 'Hard')?.count || 0,
            ranking: matchedUser.profile?.ranking || 0,
            contest_rating: userContestRanking?.rating || 0,
        };
    }

    private async fetchGitHubStats(username: string, token?: string): Promise<PlatformStats> {
        const GITHUB_URL = `https://api.github.com/users/${username}`;
        const headers: any = {
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'StudMan-Platform'
        };

        if (token) {
            headers['Authorization'] = `token ${token}`;
        }

        const response = await fetch(GITHUB_URL, { headers });

        if (response.status === 403 && response.headers.get('X-RateLimit-Remaining') === '0') {
            throw new Error('GitHub Rate Limit Exceeded. Please try again later.');
        }

        if (!response.ok) {
            throw new Error(`GitHub profile not found for: ${username}`);
        }

        const data = await response.json();

        return {
            total_solved: data.public_repos + (data.public_gists || 0),
            ranking: data.followers || 0,
        };
    }

    private async syncGitHubContributions(userId: string, username: string, supabase: any, token?: string) {
        if (!token) return;

        try {
            const GRAPHQL_URL = 'https://api.github.com/graphql';
            const now = new Date();
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(now.getDate() - 30);

            const query = `
                query($username: String!, $from: DateTime!, $to: DateTime!) {
                    user(login: $username) {
                        contributionsCollection(from: $from, to: $to) {
                            contributionCalendar {
                                weeks {
                                    contributionDays {
                                        contributionCount
                                        date
                                    }
                                }
                            }
                        }
                    }
                }
            `;

            const response = await fetch(GRAPHQL_URL, {
                method: 'POST',
                headers: {
                    'Authorization': `token ${token}`,
                    'Content-Type': 'application/json',
                    'User-Agent': 'StudMan-Platform'
                },
                body: JSON.stringify({
                    query,
                    variables: {
                        username,
                        from: thirtyDaysAgo.toISOString(),
                        to: now.toISOString()
                    }
                })
            });

            if (!response.ok) throw new Error('Failed to fetch GitHub contributions via GraphQL');

            const result = await response.json();
            const weeks = result.data?.user?.contributionsCollection?.contributionCalendar?.weeks || [];

            const contributionDays: any[] = [];
            weeks.forEach((week: any) => {
                week.contributionDays.forEach((day: any) => {
                    contributionDays.push({
                        user_id: userId,
                        date: day.date,
                        count: day.contributionCount,
                        synced_at: new Date().toISOString()
                    });
                });
            });

            // Upsert contributions
            const { error: upsertError } = await supabase
                .from('github_contributions')
                .upsert(contributionDays, { onConflict: 'user_id,date' });

            if (upsertError) throw upsertError;
        } catch (error) {
            console.error(`GitHub contribution sync failed for ${username}:`, error);
        }
    }
}
