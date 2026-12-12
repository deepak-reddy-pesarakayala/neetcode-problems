func maximalSquare(matrix [][]byte) int {
    m, n := len(matrix), len(matrix[0])
    dp := make([]int, n+1)
    maxSide := 0

    for i := 1; i <= m; i++ {
        prev := 0

        for j := 1; j <= n; j++ {
            temp := dp[j]

            if matrix[i-1][j-1] == '1' {
                dp[j] = 1 + min(dp[j], min(dp[j-1], prev))
                maxSide = max(maxSide, dp[j])
            } else {
                dp[j] = 0
            }

            prev = temp
        }
    }

    return maxSide * maxSide
}
