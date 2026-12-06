func knightDialer(n int) int {
    const mod = 1000000007

    moves := [][]int{
        {4, 6},
        {6, 8},
        {7, 9},
        {4, 8},
        {0, 3, 9},
        {},
        {0, 1, 7},
        {2, 6},
        {1, 3},
        {2, 4},
    }

    dp := make([]int, 10)
    for i := range dp {
        dp[i] = 1
    }

    for step := 2; step <= n; step++ {
        next := make([]int, 10)

        for digit := 0; digit < 10; digit++ {
            for _, neighbor := range moves[digit] {
                next[digit] = (next[digit] + dp[neighbor]) % mod
            }
        }

        dp = next
    }

    ans := 0
    for _, count := range dp {
        ans = (ans + count) % mod
    }

    return ans
}