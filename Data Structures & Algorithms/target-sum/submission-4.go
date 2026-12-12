func findTargetSumWays(nums []int, target int) int {
    sum := 0
    for _, num := range nums {
        sum += num
    }

    if target > sum || target < -sum {
        return 0
    }

    if (sum+target)%2 != 0 {
        return 0
    }

    required := (sum + target) / 2
    dp := make([]int, required+1)
    dp[0] = 1

    for _, num := range nums {
        for j := required; j >= num; j-- {
            dp[j] += dp[j-num]
        }
    }

    return dp[required]
}
