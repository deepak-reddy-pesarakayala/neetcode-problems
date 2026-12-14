func numRollsToTarget(n int, k int, target int) int {
    const mod = 1000000007

    dp := make([]int, target+1)
    dp[0] = 1

    for dice := 1; dice <= n; dice++ {
        next := make([]int, target+1)

        for sum := 1; sum <= target; sum++ {
            for face := 1; face <= k && face <= sum; face++ {
                next[sum] = (next[sum] + dp[sum-face]) % mod
            }
        }

        dp = next
    }

    return dp[target]
}
