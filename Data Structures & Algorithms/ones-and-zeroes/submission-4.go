func findMaxForm(strs []string, m int, n int) int {
    dp := make([][]int, m+1)

    for i := range dp {
        dp[i] = make([]int, n+1)
    }

    for _, s := range strs {
        zeros, ones := 0, 0

        for _, ch := range s {
            if ch == '0' {
                zeros++
            } else {
                ones++
            }
        }

        for i := m; i >= zeros; i-- {
            for j := n; j >= ones; j-- {
                dp[i][j] = max(dp[i][j], 1+dp[i-zeros][j-ones])
            }
        }
    }

    return dp[m][n]
}