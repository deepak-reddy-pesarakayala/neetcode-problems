func largestDivisibleSubset(nums []int) []int {
    sort.Ints(nums)

    n := len(nums)
    dp := make([]int, n)
    parent := make([]int, n)

    for i := 0; i < n; i++ {
        dp[i] = 1
        parent[i] = -1
    }

    maxLen := 1
    lastIndex := 0

    for i := 0; i < n; i++ {
        for j := 0; j < i; j++ {
            if nums[i]%nums[j] == 0 && dp[j]+1 > dp[i] {
                dp[i] = dp[j] + 1
                parent[i] = j
            }
        }

        if dp[i] > maxLen {
            maxLen = dp[i]
            lastIndex = i
        }
    }

    result := make([]int, 0, maxLen)

    for lastIndex != -1 {
        result = append(result, nums[lastIndex])
        lastIndex = parent[lastIndex]
    }

    return result
}