func paintWalls(cost []int, time []int) int {
    n := len(cost)
    inf := int(^uint(0) >> 1)

    dp := make([]int, n+1)
    for i := 1; i <= n; i++ {
        dp[i] = inf / 2
    }

    for i := 0; i < n; i++ {
        for j := n; j >= 1; j-- {
            prev := j - time[i] - 1
            if prev < 0 {
                prev = 0
            }

            candidate := dp[prev] + cost[i]
            if candidate < dp[j] {
                dp[j] = candidate
            }
        }
    }

    return dp[n]
}