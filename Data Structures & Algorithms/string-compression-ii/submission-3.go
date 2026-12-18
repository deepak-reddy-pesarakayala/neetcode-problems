func getLengthOfOptimalCompression(s string, k int) int {
    n := len(s)
    inf := n + 1

    dp := make([][]int, n+1)
    for i := range dp {
        dp[i] = make([]int, k+1)
        for j := range dp[i] {
            dp[i][j] = inf
        }
    }

    dp[0][0] = 0

    for i := 1; i <= n; i++ {
        for d := 0; d <= k; d++ {
            if d > 0 {
                dp[i][d] = dp[i-1][d-1]
            }

            count := 0
            deleted := 0

            for j := i; j >= 1; j-- {
                if s[j-1] == s[i-1] {
                    count++
                } else {
                    deleted++
                }

                if deleted > d {
                    break
                }

                add := 1
                if count >= 2 {
                    add++
                }
                if count >= 10 {
                    add++
                }
                if count >= 100 {
                    add++
                }

                prev := d - deleted
                if dp[j-1][prev]+add < dp[i][d] {
                    dp[i][d] = dp[j-1][prev] + add
                }
            }
        }
    }

    return dp[n][k]
}