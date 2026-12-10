func maxPalindromes(s string, k int) int {
    n := len(s)
    dp := make([]int, n+1)

    for center := 0; center < n; center++ {
        for _, d := range []int{0, 1} {
            l, r := center, center+d

            for l >= 0 && r < n && s[l] == s[r] {
                if r-l+1 >= k {
                    dp[r+1] = max(dp[r+1], dp[l]+1)
                }
                l--
                r++
            }
        }

        for i := center + 1; i <= n; i++ {
            dp[i] = max(dp[i], dp[i-1])
        }
    }

    return dp[n]
}
