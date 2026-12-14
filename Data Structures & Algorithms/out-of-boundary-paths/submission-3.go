func findPaths(m int, n int, maxMove int, startRow int, startColumn int) int {
    const mod = 1000000007

    dp := make([][]int, m)
    for i := range dp {
        dp[i] = make([]int, n)
    }

    dp[startRow][startColumn] = 1

    dirs := [][2]int{{0, 1}, {0, -1}, {1, 0}, {-1, 0}}
    ans := 0

    for move := 1; move <= maxMove; move++ {
        next := make([][]int, m)
        for i := range next {
            next[i] = make([]int, n)
        }

        for i := 0; i < m; i++ {
            for j := 0; j < n; j++ {
                if dp[i][j] == 0 {
                    continue
                }

                for _, d := range dirs {
                    nr, nc := i+d[0], j+d[1]

                    if nr < 0 || nr >= m || nc < 0 || nc >= n {
                        ans = (ans + dp[i][j]) % mod
                    } else {
                        next[nr][nc] = (next[nr][nc] + dp[i][j]) % mod
                    }
                }
            }
        }

        dp = next
    }

    return ans
}
