func findRotateSteps(ring string, key string) int {
    n := len(ring)
    inf := int(^uint(0) >> 1)

    pos := make([][]int, 26)
    for i := 0; i < n; i++ {
        pos[ring[i]-'a'] = append(pos[ring[i]-'a'], i)
    }

    dp := make([]int, n)
    for i := range dp {
        dp[i] = inf
    }
    dp[0] = 0

    for i := 0; i < len(key); i++ {
        next := make([]int, n)
        for j := range next {
            next[j] = inf
        }

        for _, target := range pos[key[i]-'a'] {
            for current := 0; current < n; current++ {
                if dp[current] == inf {
                    continue
                }

                diff := abs(target - current)
                steps := min(diff, n-diff)

                next[target] = min(next[target], dp[current]+steps+1)
            }
        }

        dp = next
    }

    ans := inf
    for _, v := range dp {
        ans = min(ans, v)
    }

    return ans
}

func abs(x int) int {
    if x < 0 {
        return -x
    }
    return x
}