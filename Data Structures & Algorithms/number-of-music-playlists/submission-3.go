func numMusicPlaylists(n int, goal int, k int) int {
    const mod int64 = 1000000007

    dp := make([]int64, n+1)
    dp[0] = 1

    for i := 1; i <= goal; i++ {
        next := make([]int64, n+1)

        for j := 1; j <= n && j <= i; j++ {
            next[j] = (dp[j-1]*int64(n-j+1) + dp[j]*int64(max(j-k, 0))) % mod
        }

        dp = next
    }

    return int(dp[n])
}