func minStickers(stickers []string, target string) int {
    memo := make(map[string]int)
    memo[""] = 0

    counts := make([][26]int, len(stickers))

    for i, sticker := range stickers {
        for _, ch := range sticker {
            counts[i][ch-'a']++
        }
    }

    var dfs func(string) int

    dfs = func(remaining string) int {
        if val, ok := memo[remaining]; ok {
            return val
        }

        var targetCount [26]int

        for _, ch := range remaining {
            targetCount[ch-'a']++
        }

        first := remaining[0] - 'a'
        ans := int(^uint(0) >> 1)

        for _, sticker := range counts {
            if sticker[first] == 0 {
                continue
            }

            next := ""

            for i := 0; i < 26; i++ {
                diff := targetCount[i] - sticker[i]

                for j := 0; j < diff; j++ {
                    next += string(rune('a' + i))
                }
            }

            sub := dfs(next)

            if sub != -1 && sub+1 < ans {
                ans = sub + 1
            }
        }

        if ans == int(^uint(0)>>1) {
            ans = -1
        }

        memo[remaining] = ans
        return ans
    }

    return dfs(target)
}