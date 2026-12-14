func minFallingPathSum(matrix [][]int) int {
    n := len(matrix)
    dp := make([]int, n)

    copy(dp, matrix[0])

    for i := 1; i < n; i++ {
        next := make([]int, n)

        for j := 0; j < n; j++ {
            best := dp[j]

            if j > 0 {
                best = min(best, dp[j-1])
            }

            if j < n-1 {
                best = min(best, dp[j+1])
            }

            next[j] = matrix[i][j] + best
        }

        dp = next
    }

    ans := dp[0]
    for _, v := range dp {
        ans = min(ans, v)
    }

    return ans
}
