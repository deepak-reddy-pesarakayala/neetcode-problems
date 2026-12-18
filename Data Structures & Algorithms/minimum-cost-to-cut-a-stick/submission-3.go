func minCost(n int, cuts []int) int {
    cuts = append(cuts, 0, n)
    sort.Ints(cuts)

    m := len(cuts)
    dp := make([][]int, m)

    for i := range dp {
        dp[i] = make([]int, m)
    }

    for length := 2; length < m; length++ {
        for i := 0; i+length < m; i++ {
            j := i + length
            dp[i][j] = int(^uint(0) >> 1)

            for k := i + 1; k < j; k++ {
                cost := cuts[j] - cuts[i] + dp[i][k] + dp[k][j]
                if cost < dp[i][j] {
                    dp[i][j] = cost
                }
            }
        }
    }

    return dp[0][m-1]
}