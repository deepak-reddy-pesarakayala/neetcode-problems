func mincostTickets(days []int, costs []int) int {
    n := len(days)
    dp := make([]int, n+1)

    for i := n - 1; i >= 0; i-- {
        dp[i] = costs[0] + dp[i+1]

        j := i
        for j < n && days[j] < days[i]+7 {
            j++
        }
        dp[i] = min(dp[i], costs[1]+dp[j])

        j = i
        for j < n && days[j] < days[i]+30 {
            j++
        }
        dp[i] = min(dp[i], costs[2]+dp[j])
    }

    return dp[0]
}