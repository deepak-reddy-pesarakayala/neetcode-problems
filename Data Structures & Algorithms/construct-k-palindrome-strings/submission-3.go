func canConstruct(s string, k int) bool {
    if len(s) < k {
        return false
    }

    freq := make([]int, 26)

    for i := 0; i < len(s); i++ {
        freq[s[i]-'a']++
    }

    oddCount := 0

    for _, count := range freq {
        if count%2 == 1 {
            oddCount++
        }
    }

    return oddCount <= k
}