func tallestBillboard(rods []int) int {
    dp := map[int]int{0: 0}

    for _, rod := range rods {
        next := make(map[int]int)

        for diff, height := range dp {
            update := func(d, h int) {
                if old, ok := next[d]; !ok || h > old {
                    next[d] = h
                }
            }

            update(diff, height)

            update(diff+rod, height)

            newDiff := diff - rod
            if newDiff < 0 {
                newDiff = -newDiff
            }

            update(newDiff, height+min(diff, rod))
        }

        dp = next
    }

    return dp[0]
}

func min(a, b int) int {
    if a < b {
        return a
    }
    return b
}