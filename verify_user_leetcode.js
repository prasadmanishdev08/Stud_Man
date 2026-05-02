async function verifyUserLeetCode(username) {
    try {
        const LEETCODE_GRAPHQL_ID = "https://leetcode.com/graphql"
        const query = `
      query userProblemsSolved($username: String!) {
        matchedUser(username: $username) {
          submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
              submissions
            }
          }
        }
      }
    `

        const response = await fetch(LEETCODE_GRAPHQL_ID, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Referer": "https://leetcode.com",
            },
            body: JSON.stringify({
                query,
                variables: { username },
            }),
        })

        const result = await response.json()
        console.log('Result for ' + username + ':', JSON.stringify(result, null, 2));
    } catch (error) {
        console.error('Verification failed:', error)
    }
}

verifyUserLeetCode('prasadmanishus8910');
