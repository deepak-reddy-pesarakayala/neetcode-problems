func findAllConcatenatedWordsInADict(words []string) []string {
    wordSet := make(map[string]bool)

    for _, word := range words {
        wordSet[word] = true
    }

    result := []string{}

    for _, word := range words {
        delete(wordSet, word)

        n := len(word)
        dp := make([]int, n+1)
        dp[0] = 0

        for i := 1; i <= n; i++ {
            for j := 0; j < i; j++ {
                if dp[j] >= 0 && wordSet[word[j:i]] {
                    dp[i] = dp[j] + 1
                    break
                }
            }
            if dp[i] == 0 {
                dp[i] = -1
            }
        }

        if dp[n] >= 2 {
            result = append(result, word)
        }

        wordSet[word] = true
    }

    return result
}