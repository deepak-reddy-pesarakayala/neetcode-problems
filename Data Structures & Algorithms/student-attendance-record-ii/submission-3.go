func checkRecord(n int) int {
    const mod = 1000000007

    dp := make([][]int, 2)
    for i := range dp {
        dp[i] = make([]int, 3)
    }

    dp[0][0] = 1

    for i := 0; i < n; i++ {
        next := make([][]int, 2)
        for j := range next {
            next[j] = make([]int, 3)
        }

        for a := 0; a <= 1; a++ {
            for l := 0; l <= 2; l++ {
                val := dp[a][l]

                if val == 0 {
                    continue
                }

                next[a][0] = (next[a][0] + val) % mod

                if l < 2 {
                    next[a][l+1] = (next[a][l+1] + val) % mod
                }

                if a == 0 {
                    next[1][0] = (next[1][0] + val) % mod
                }
            }
        }

        dp = next
    }

    ans := 0
    for a := 0; a <= 1; a++ {
        for l := 0; l <= 2; l++ {
            ans = (ans + dp[a][l]) % mod
        }
    }

    return ans
}
