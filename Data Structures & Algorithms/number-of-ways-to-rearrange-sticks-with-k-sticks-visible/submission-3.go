func rearrangeSticks(n int, k int) int {
    const mod int64 = 1000000007

    dp := make([]int64, k+1)
    dp[0] = 1

    for i := 1; i <= n; i++ {
        for j := min(i, k); j >= 1; j-- {
            dp[j] = (dp[j-1] + int64(i-1)*dp[j]) % mod
        }
        dp[0] = 0
    }

    return int(dp[k])
}