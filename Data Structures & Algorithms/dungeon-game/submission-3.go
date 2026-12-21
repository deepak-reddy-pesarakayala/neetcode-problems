func calculateMinimumHP(dungeon [][]int) int {
    m, n := len(dungeon), len(dungeon[0])

    dp := make([]int, n+1)

    for j := range dp {
        dp[j] = int(^uint(0)>>1) / 2
    }

    dp[n-1] = 1

    for i := m - 1; i >= 0; i-- {
        for j := n - 1; j >= 0; j-- {
            need := min(dp[j], dp[j+1]) - dungeon[i][j]

            if need < 1 {
                need = 1
            }

            dp[j] = need
        }
    }

    return dp[0]
}