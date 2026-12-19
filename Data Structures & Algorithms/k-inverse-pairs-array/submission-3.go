func kInversePairs(n int, k int) int {
    const mod = 1000000007

    if k > n*(n-1)/2 {
        return 0
    }

    dp := make([]int, k+1)
    dp[0] = 1

    for i := 1; i <= n; i++ {
        next := make([]int, k+1)
        window := 0

        for j := 0; j <= k; j++ {
            window = (window + dp[j]) % mod

            if j >= i {
                window = (window - dp[j-i] + mod) % mod
            }

            next[j] = window
        }

        dp = next
    }

    return dp[k]
}
