func lastStoneWeightII(stones []int) int {
    sum := 0
    for _, w := range stones {
        sum += w
    }

    target := sum / 2
    dp := make([]bool, target+1)
    dp[0] = true

    for _, w := range stones {
        for j := target; j >= w; j-- {
            dp[j] = dp[j] || dp[j-w]
        }
    }

    for j := target; j >= 0; j-- {
        if dp[j] {
            return sum - 2*j
        }
    }

    return 0
}
