func stoneGame(piles []int) bool {
    n := len(piles)
    dp := make([]int, n)

    for i := 0; i < n; i++ {
        dp[i] = piles[i]
    }

    for length := 2; length <= n; length++ {
        for i := 0; i <= n-length; i++ {
            j := i + length - 1
            dp[i] = max(piles[i]-dp[i+1], piles[j]-dp[i])
        }
    }

    return dp[0] > 0
}
