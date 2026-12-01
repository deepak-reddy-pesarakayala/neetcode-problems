func minHeightShelves(books [][]int, shelfWidth int) int {
    n := len(books)
    dp := make([]int, n+1)

    for i := 1; i <= n; i++ {
        dp[i] = dp[i-1] + books[i-1][1]

        width := 0
        maxHeight := 0

        for j := i; j >= 1; j-- {
            width += books[j-1][0]

            if width > shelfWidth {
                break
            }

            maxHeight = max(maxHeight, books[j-1][1])
            dp[i] = min(dp[i], dp[j-1]+maxHeight)
        }
    }

    return dp[n]
}