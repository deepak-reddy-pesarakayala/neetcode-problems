func longestIdealString(s string, k int) int {
    dp := make([]int, 26)
    ans := 0

    for i := 0; i < len(s); i++ {
        c := int(s[i] - 'a')
        best := 0

        for j := 0; j < 26; j++ {
            if abs(c-j) <= k {
                best = max(best, dp[j])
            }
        }

        dp[c] = best + 1
        ans = max(ans, dp[c])
    }

    return ans
}

func abs(x int) int {
    if x < 0 {
        return -x
    }
    return x
}