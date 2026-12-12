func longestIncreasingPath(matrix [][]int) int {
    m, n := len(matrix), len(matrix[0])
    dp := make([][]int, m)

    for i := range dp {
        dp[i] = make([]int, n)
    }

    dirs := [][2]int{{0, 1}, {0, -1}, {1, 0}, {-1, 0}}

    var dfs func(int, int) int
    dfs = func(r, c int) int {
        if dp[r][c] != 0 {
            return dp[r][c]
        }

        dp[r][c] = 1

        for _, d := range dirs {
            nr, nc := r+d[0], c+d[1]

            if nr >= 0 && nr < m && nc >= 0 && nc < n &&
                matrix[nr][nc] > matrix[r][c] {
                dp[r][c] = max(dp[r][c], 1+dfs(nr, nc))
            }
        }

        return dp[r][c]
    }

    ans := 0

    for i := 0; i < m; i++ {
        for j := 0; j < n; j++ {
            ans = max(ans, dfs(i, j))
        }
    }

    return ans
}