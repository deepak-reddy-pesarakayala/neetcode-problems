func smallestSufficientTeam(req_skills []string, people [][]string) []int {
    n := len(req_skills)
    m := len(people)

    skillMap := make(map[string]int)
    for i, skill := range req_skills {
        skillMap[skill] = i
    }

    masks := make([]int, m)

    for i, person := range people {
        for _, skill := range person {
            masks[i] |= 1 << skillMap[skill]
        }
    }

    size := 1 << n
    dp := make([][]int, size)
    dp[0] = []int{}

    for i := 0; i < m; i++ {
        for mask := size - 1; mask >= 0; mask-- {
            if dp[mask] == nil {
                continue
            }

            newMask := mask | masks[i]

            if newMask == mask {
                continue
            }

            candidate := make([]int, len(dp[mask])+1)
            copy(candidate, dp[mask])
            candidate[len(candidate)-1] = i

            if dp[newMask] == nil || len(candidate) < len(dp[newMask]) {
                dp[newMask] = candidate
            }
        }
    }

    return dp[size-1]
}
