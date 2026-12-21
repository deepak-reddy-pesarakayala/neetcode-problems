func isMatch(s string, p string) bool {
    m, n := len(s), len(p)

    dp := make([]bool, n+1)
    dp[0] = true

    for j := 1; j <= n; j++ {
        if p[j-1] == '*' {
            dp[j] = dp[j-1]
        }
    }

    for i := 1; i <= m; i++ {
        next := make([]bool, n+1)

        for j := 1; j <= n; j++ {
            if p[j-1] == '*' {
                next[j] = next[j-1] || dp[j]
            } else if p[j-1] == '?' || p[j-1] == s[i-1] {
                next[j] = dp[j-1]
            }
        }

        dp = next
    }

    return dp[n]
}