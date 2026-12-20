func cherryPickup(grid [][]int) int {
    m, n := len(grid), len(grid[0])
    neg := -1 << 30

    dp := make([][]int, n)
    for i := range dp {
        dp[i] = make([]int, n)
        for j := range dp[i] {
            dp[i][j] = neg
        }
    }

    dp[0][n-1] = grid[0][0] + grid[0][n-1]

    for r := 1; r < m; r++ {
        next := make([][]int, n)

        for i := range next {
            next[i] = make([]int, n)
            for j := range next[i] {
                next[i][j] = neg
            }
        }

        for c1 := 0; c1 < n; c1++ {
            for c2 := 0; c2 < n; c2++ {
                best := neg

                for p1 := c1 - 1; p1 <= c1+1; p1++ {
                    for p2 := c2 - 1; p2 <= c2+1; p2++ {
                        if p1 >= 0 && p1 < n && p2 >= 0 && p2 < n {
                            best = max(best, dp[p1][p2])
                        }
                    }
                }

                if best == neg {
                    continue
                }

                cherries := grid[r][c1]
                if c1 != c2 {
                    cherries += grid[r][c2]
                }

                next[c1][c2] = best + cherries
            }
        }

        dp = next
    }

    ans := 0
    for c1 := 0; c1 < n; c1++ {
        for c2 := 0; c2 < n; c2++ {
            ans = max(ans, dp[c1][c2])
        }
    }

    return ans
}