func numDistinct(s string, t string) int {
    m, n := len(s), len(t)

    dp := make([]int, n+1)
    dp[0] = 1

    for i := 0; i < m; i++ {
        for j := n; j >= 1; j-- {
            if s[i] == t[j-1] {
                dp[j] += dp[j-1]
            }
        }
    }

    return dp[n]
}