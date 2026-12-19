func numberOfArithmeticSlices(nums []int) int {
    n := len(nums)
    dp := make([]map[int]int, n)

    for i := 0; i < n; i++ {
        dp[i] = make(map[int]int)
    }

    ans := 0

    for i := 0; i < n; i++ {
        for j := 0; j < i; j++ {
            diff := int64(nums[i]) - int64(nums[j])

            if diff < -2147483648 || diff > 2147483647 {
                continue
            }

            d := int(diff)
            count := dp[j][d]

            ans += count
            dp[i][d] += count + 1
        }
    }

    return ans
}