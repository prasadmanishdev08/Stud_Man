async function testGitHubStats(username) {
    try {
        const GITHUB_URL = `https://api.github.com/users/${username}`;
        console.log(`Fetching GitHub stats for: ${username}...`);

        const response = await fetch(GITHUB_URL, {
            headers: {
                'Accept': 'application/vnd.github.v3+json',
                'User-Agent': 'StudMan-Platform'
            }
        });

        if (!response.ok) {
            console.error(`GitHub API error: ${response.statusText}`);
            return;
        }

        const data = await response.json();

        console.log('GitHub Stats:');
        console.log(`- Repos: ${data.public_repos}`);
        console.log(`- Followers: ${data.followers}`);
        console.log(`- Following: ${data.following}`);
        console.log(`- Gists: ${data.public_gists}`);
    } catch (error) {
        console.error('Test failed:', error);
    }
}

testGitHubStats('google');
