func integerBreak(n int) int {
    dp := make([]int, n+1)

    dp[1] = 1

    for i := 2; i <= n; i++ {
        for j := 1; j < i; j++ {
            dp[i] = max(dp[i], j*max(i-j, dp[i-j]))
        }
    }

    return dp[n]
}