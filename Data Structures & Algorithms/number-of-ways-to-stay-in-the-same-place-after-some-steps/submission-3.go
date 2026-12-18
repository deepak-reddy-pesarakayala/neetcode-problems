func numWays(steps int, arrLen int) int {
    const mod = 1000000007

    maxPos := min(steps/2, arrLen-1)
    dp := make([]int, maxPos+1)
    dp[0] = 1

    for s := 1; s <= steps; s++ {
        next := make([]int, maxPos+1)

        for i := 0; i <= maxPos; i++ {
            next[i] = dp[i]

            if i > 0 {
                next[i] = (next[i] + dp[i-1]) % mod
            }

            if i < maxPos {
                next[i] = (next[i] + dp[i+1]) % mod
            }
        }

        dp = next
    }

    return dp[0]
}