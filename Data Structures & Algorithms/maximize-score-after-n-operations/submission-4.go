func maxScore(nums []int) int {
    n := len(nums)
    size := 1 << n

    gcd := func(a, b int) int {
        for b != 0 {
            a, b = b, a%b
        }
        return a
    }

    dp := make([]int, size)

    for mask := 0; mask < size; mask++ {
        count := 0
        for i := 0; i < n; i++ {
            if mask&(1<<i) != 0 {
                count++
            }
        }

        if count%2 != 0 {
            continue
        }

        op := count/2 + 1

        for i := 0; i < n; i++ {
            if mask&(1<<i) != 0 {
                continue
            }

            for j := i + 1; j < n; j++ {
                if mask&(1<<j) != 0 {
                    continue
                }

                nextMask := mask | (1 << i) | (1 << j)
                score := dp[mask] + op*gcd(nums[i], nums[j])

                if score > dp[nextMask] {
                    dp[nextMask] = score
                }
            }
        }
    }

    return dp[size-1]
}
