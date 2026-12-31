func minimumPushes(word string) int {
    freq := make([]int, 26)

    for i := 0; i < len(word); i++ {
        freq[word[i]-'a']++
    }

    sort.Sort(sort.Reverse(sort.IntSlice(freq)))

    ans := 0

    for i, count := range freq {
        if count == 0 {
            break
        }

        pushes := i/8 + 1
        ans += count * pushes
    }

    return ans
}