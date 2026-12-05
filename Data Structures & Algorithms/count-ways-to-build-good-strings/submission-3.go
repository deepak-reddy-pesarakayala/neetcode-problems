func countGoodStrings(low int, high int, zero int, one int) int {
    const mod = 1000000007

    dp := make([]int, high+1)
    dp[0] = 1

    ans := 0

    for i := 0; i <= high; i++ {
        if i >= low {
            ans = (ans + dp[i]) % mod
        }

        if i+zero <= high {
            dp[i+zero] = (dp[i+zero] + dp[i]) % mod
        }

        if i+one <= high {
            dp[i+one] = (dp[i+one] + dp[i]) % mod
        }
    }

    return ans
}