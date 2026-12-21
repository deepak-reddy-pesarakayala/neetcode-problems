func splitArraySameAverage(nums []int) bool {
    n := len(nums)
    total := 0

    for _, x := range nums {
        total += x
    }

    for k := 1; k <= n/2; k++ {
        if total*k%n == 0 {
            target := total * k / n

            dp := make([]map[int]bool, k+1)
            for i := range dp {
                dp[i] = make(map[int]bool)
            }

            dp[0][0] = true

            for _, x := range nums {
                for j := k; j >= 1; j-- {
                    for sum := range dp[j-1] {
                        if sum+x <= target {
                            dp[j][sum+x] = true
                        }
                    }
                }
            }

            if dp[k][target] {
                return true
            }
        }
    }

    return false
}