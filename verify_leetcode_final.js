async function getLeetCodeStats(username) {
    try {
        const LEETCODE_GRAPHQL_ID = "https://leetcode.com/graphql"
        const query = `
      query userProblemsSolved($username: String!) {
        allQuestionsCount {
          difficulty
          count
        }
        matchedUser(username: $username) {
          submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
              submissions
            }
            totalSubmissionNum {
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

        if (result.errors) {
            console.error('LeetCode API error:', JSON.stringify(result.errors, null, 2))
            return null
        }

        if (!result.data.matchedUser) return null

        const acStats = result.data.matchedUser.submitStatsGlobal.acSubmissionNum
        const totalStats = result.data.matchedUser.submitStatsGlobal.totalSubmissionNum
        const allQuestions = result.data.allQuestionsCount

        const allAc = acStats.find((s) => s.difficulty === "All")
        const allTotal = totalStats.find((s) => s.difficulty === "All")

        return {
            totalSolved: allAc?.count || 0,
            easySolved: acStats.find((s) => s.difficulty === "Easy")?.count || 0,
            mediumSolved: acStats.find((s) => s.difficulty === "Medium")?.count || 0,
            hardSolved: acStats.find((s) => s.difficulty === "Hard")?.count || 0,
            totalQuestions: allQuestions.find((c) => c.difficulty === "All")?.count || 0,
            totalSubmissions: allTotal?.submissions || 0,
            acceptedSubmissions: allAc?.submissions || 0
        }
    } catch (error) {
        console.error('Failed to fetch LeetCode stats:', error)
        return null
    }
}

getLeetCodeStats('leetcode').then(data => {
    console.log('Final Verification data:', JSON.stringify(data, null, 2));
});
