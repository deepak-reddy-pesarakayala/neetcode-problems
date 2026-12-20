func minFallingPathSum(grid [][]int) int {
    n := len(grid)

    if n == 1 {
        return grid[0][0]
    }

    prev := make([]int, n)
    copy(prev, grid[0])

    for i := 1; i < n; i++ {
        first, second := int(^uint(0)>>1), int(^uint(0)>>1)
        minIndex := -1

        for j := 0; j < n; j++ {
            if prev[j] < first {
                second = first
                first = prev[j]
                minIndex = j
            } else if prev[j] < second {
                second = prev[j]
            }
        }

        curr := make([]int, n)

        for j := 0; j < n; j++ {
            if j == minIndex {
                curr[j] = grid[i][j] + second
            } else {
                curr[j] = grid[i][j] + first
            }
        }

        prev = curr
    }

    ans := prev[0]
    for j := 1; j < n; j++ {
        if prev[j] < ans {
            ans = prev[j]
        }
    }

    return ans
}