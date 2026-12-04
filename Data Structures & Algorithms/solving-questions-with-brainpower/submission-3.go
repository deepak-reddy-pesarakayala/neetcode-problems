func mostPoints(questions [][]int) int64 {
    n := len(questions)
    dp := make([]int64, n+1)

    for i := n - 1; i >= 0; i-- {
        next := i + questions[i][1] + 1
        if next > n {
            next = n
        }

        solve := int64(questions[i][0]) + dp[next]
        skip := dp[i+1]

        dp[i] = max(solve, skip)
    }

    return dp[0]
}