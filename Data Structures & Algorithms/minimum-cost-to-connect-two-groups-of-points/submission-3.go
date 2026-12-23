func connectTwoGroups(cost [][]int) int {
    m, n := len(cost), len(cost[0])
    inf := 1 << 30

    minCost := make([]int, n)

    for j := 0; j < n; j++ {
        minCost[j] = inf
        for i := 0; i < m; i++ {
            if cost[i][j] < minCost[j] {
                minCost[j] = cost[i][j]
            }
        }
    }

    dp := make([]int, 1<<n)
    for i := 1; i < len(dp); i++ {
        dp[i] = inf
    }

    for i := 0; i < m; i++ {
        next := make([]int, 1<<n)

        for mask := range next {
            next[mask] = inf
        }

        for mask := 0; mask < (1 << n); mask++ {
            if dp[mask] == inf {
                continue
            }

            for j := 0; j < n; j++ {
                newMask := mask | (1 << j)
                val := dp[mask] + cost[i][j]

                if val < next[newMask] {
                    next[newMask] = val
                }
            }
        }

        dp = next
    }

    ans := inf
    fullMask := (1 << n) - 1

    for mask := 0; mask <= fullMask; mask++ {
        total := dp[mask]

        for j := 0; j < n; j++ {
            if mask&(1<<j) == 0 {
                total += minCost[j]
            }
        }

        if total < ans {
            ans = total
        }
    }

    return ans
}