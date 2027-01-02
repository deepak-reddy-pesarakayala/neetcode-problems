func minDeletions(s string) int {
    freq := make([]int, 26)

    for i := 0; i < len(s); i++ {
        freq[s[i]-'a']++
    }

    used := make(map[int]bool)
    deletions := 0

    for _, count := range freq {
        for count > 0 && used[count] {
            count--
            deletions++
        }

        if count > 0 {
            used[count] = true
        }
    }

    return deletions
}