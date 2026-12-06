func longestStrChain(words []string) int {
    sort.Slice(words, func(i, j int) bool {
        return len(words[i]) < len(words[j])
    })

    dp := make(map[string]int)
    ans := 1

    for _, word := range words {
        best := 1

        for i := 0; i < len(word); i++ {
            prev := word[:i] + word[i+1:]

            if dp[prev]+1 > best {
                best = dp[prev] + 1
            }
        }

        if best > dp[word] {
            dp[word] = best
        }

        if dp[word] > ans {
            ans = dp[word]
        }
    }

    return ans
}