func minimumLength(s string) int {
    freq := make([]int, 26)

    for i := 0; i < len(s); i++ {
        freq[s[i]-'a']++
    }

    ans := 0

    for _, count := range freq {
        if count == 0 {
            continue
        }

        if count%2 == 0 {
            ans += 2
        } else {
            ans += 1
        }
    }

    return ans
}