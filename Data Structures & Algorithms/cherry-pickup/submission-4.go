func cherryPickup(grid [][]int) int {
    n := len(grid)
    neg := -1 << 30

    dp := make([][]int, n)
    for i := range dp {
        dp[i] = make([]int, n)
        for j := range dp[i] {
            dp[i][j] = neg
        }
    }

    dp[0][0] = grid[0][0]

    for step := 1; step <= 2*n-2; step++ {
        next := make([][]int, n)
        for i := range next {
            next[i] = make([]int, n)
            for j := range next[i] {
                next[i][j] = neg
            }
        }

        for r1 := 0; r1 < n; r1++ {
            c1 := step - r1
            if c1 < 0 || c1 >= n || grid[r1][c1] == -1 {
                continue
            }

            for r2 := 0; r2 < n; r2++ {
                c2 := step - r2
                if c2 < 0 || c2 >= n || grid[r2][c2] == -1 {
                    continue
                }

                best := dp[r1][r2]

                if r1 > 0 && dp[r1-1][r2] > best {
                    best = dp[r1-1][r2]
                }
                if r2 > 0 && dp[r1][r2-1] > best {
                    best = dp[r1][r2-1]
                }
                if r1 > 0 && r2 > 0 && dp[r1-1][r2-1] > best {
                    best = dp[r1-1][r2-1]
                }

                if best == neg {
                    continue
                }

                cherries := grid[r1][c1]
                if r1 != r2 {
                    cherries += grid[r2][c2]
                }

                next[r1][r2] = best + cherries
            }
        }

        dp = next
    }

    if dp[n-1][n-1] < 0 {
        return 0
    }

    return dp[n-1][n-1]
}
