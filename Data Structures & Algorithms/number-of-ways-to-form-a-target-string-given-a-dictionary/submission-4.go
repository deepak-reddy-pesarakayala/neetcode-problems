func numWays(words []string, target string) int {
    const mod int64 = 1000000007

    m := len(words[0])
    n := len(target)

    if n > m {
        return 0
    }

    freq := make([][26]int, m)

    for _, word := range words {
        for j := 0; j < m; j++ {
            freq[j][word[j]-'a']++
        }
    }

    dp := make([]int64, n+1)
    dp[0] = 1

    for j := 0; j < m; j++ {
        for i := min(n, j+1); i >= 1; i-- {
            count := int64(freq[j][target[i-1]-'a'])
            dp[i] = (dp[i] + dp[i-1]*count) % mod
        }
    }

    return int(dp[n])
}