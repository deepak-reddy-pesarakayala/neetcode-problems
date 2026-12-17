func profitableSchemes(n int, minProfit int, group []int, profit []int) int {
    const mod = 1000000007

    dp := make([][]int, n+1)
    for i := range dp {
        dp[i] = make([]int, minProfit+1)
    }

    dp[0][0] = 1

    for i := 0; i < len(group); i++ {
        g := group[i]
        p := profit[i]

        for members := n; members >= g; members-- {
            for earned := minProfit; earned >= 0; earned-- {
                newProfit := min(minProfit, earned+p)

                dp[members][newProfit] = (dp[members][newProfit] +
                    dp[members-g][earned]) % mod
            }
        }
    }

    ans := 0
    for members := 0; members <= n; members++ {
        ans = (ans + dp[members][minProfit]) % mod
    }

    return ans
}