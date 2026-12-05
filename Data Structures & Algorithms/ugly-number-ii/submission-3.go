func nthUglyNumber(n int) int {
    dp := make([]int, n)
    dp[0] = 1

    i2, i3, i5 := 0, 0, 0

    for i := 1; i < n; i++ {
        a := dp[i2] * 2
        b := dp[i3] * 3
        c := dp[i5] * 5

        dp[i] = min(a, min(b, c))

        if dp[i] == a {
            i2++
        }
        if dp[i] == b {
            i3++
        }
        if dp[i] == c {
            i5++
        }
    }

    return dp[n-1]
}
