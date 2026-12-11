func maxPoints(points [][]int) int64 {
    m, n := len(points), len(points[0])

    dp := make([]int64, n)
    for j := 0; j < n; j++ {
        dp[j] = int64(points[0][j])
    }

    for i := 1; i < m; i++ {
        left := make([]int64, n)
        right := make([]int64, n)

        left[0] = dp[0]
        for j := 1; j < n; j++ {
            left[j] = max(dp[j], left[j-1]-1)
        }

        right[n-1] = dp[n-1]
        for j := n - 2; j >= 0; j-- {
            right[j] = max(dp[j], right[j+1]-1)
        }

        for j := 0; j < n; j++ {
            dp[j] = int64(points[i][j]) + max(left[j], right[j])
        }
    }

    ans := int64(0)
    for _, v := range dp {
        ans = max(ans, v)
    }

    return ans
}