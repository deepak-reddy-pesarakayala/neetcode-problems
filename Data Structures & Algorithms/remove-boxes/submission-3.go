func removeBoxes(boxes []int) int {
    n := len(boxes)

    dp := make([][][]int, n)
    for i := range dp {
        dp[i] = make([][]int, n)
        for j := range dp[i] {
            dp[i][j] = make([]int, n)
        }
    }

    var dfs func(int, int, int) int

    dfs = func(l, r, k int) int {
        if l > r {
            return 0
        }

        for l < r && boxes[r] == boxes[r-1] {
            r--
            k++
        }

        if dp[l][r][k] != 0 {
            return dp[l][r][k]
        }

        res := dfs(l, r-1, 0) + (k+1)*(k+1)

        for i := l; i < r; i++ {
            if boxes[i] == boxes[r] {
                val := dfs(l, i, k+1) + dfs(i+1, r-1, 0)
                if val > res {
                    res = val
                }
            }
        }

        dp[l][r][k] = res
        return res
    }

    return dfs(0, n-1, 0)
}