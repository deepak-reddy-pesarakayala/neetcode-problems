func maxSumAfterPartitioning(arr []int, k int) int {
    n := len(arr)
    dp := make([]int, n+1)

    for i := 1; i <= n; i++ {
        maxVal := 0

        for j := 1; j <= k && j <= i; j++ {
            if arr[i-j] > maxVal {
                maxVal = arr[i-j]
            }

            sum := dp[i-j] + maxVal*j

            if sum > dp[i] {
                dp[i] = sum
            }
        }
    }

    return dp[n]
}