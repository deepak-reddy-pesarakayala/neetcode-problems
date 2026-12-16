func maxValueOfCoins(piles [][]int, k int) int {
    dp := make([]int, k+1)

    for _, pile := range piles {
        prefix := make([]int, len(pile)+1)

        for i := 0; i < len(pile); i++ {
            prefix[i+1] = prefix[i] + pile[i]
        }

        for j := k; j >= 1; j-- {
            limit := min(j, len(pile))

            for x := 1; x <= limit; x++ {
                dp[j] = max(dp[j], dp[j-x]+prefix[x])
            }
        }
    }

    return dp[k]
}