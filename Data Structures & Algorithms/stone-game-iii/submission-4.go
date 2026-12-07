func stoneGameIII(stoneValue []int) string {
    n := len(stoneValue)
    dp := make([]int, n+1)

    for i := n - 1; i >= 0; i-- {
        dp[i] = -1 << 60
        sum := 0

        for j := 0; j < 3 && i+j < n; j++ {
            sum += stoneValue[i+j]
            score := sum - dp[i+j+1]

            if score > dp[i] {
                dp[i] = score
            }
        }
    }

    if dp[0] > 0 {
        return "Alice"
    } else if dp[0] < 0 {
        return "Bob"
    }

    return "Tie"
}