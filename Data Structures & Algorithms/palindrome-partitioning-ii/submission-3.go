func minCut(s string) int {
    n := len(s)
    pal := make([][]bool, n)

    for i := range pal {
        pal[i] = make([]bool, n)
    }

    for i := n - 1; i >= 0; i-- {
        for j := i; j < n; j++ {
            if s[i] == s[j] && (j-i <= 2 || pal[i+1][j-1]) {
                pal[i][j] = true
            }
        }
    }

    dp := make([]int, n+1)
    for i := 0; i <= n; i++ {
        dp[i] = i - 1
    }

    for i := 1; i <= n; i++ {
        for j := 0; j < i; j++ {
            if pal[j][i-1] {
                dp[i] = min(dp[i], dp[j]+1)
            }
        }
    }

    return dp[n]
}
