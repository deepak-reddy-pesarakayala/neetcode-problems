func lenLongestFibSubseq(arr []int) int {
    n := len(arr)

    index := make(map[int]int, n)
    for i, v := range arr {
        index[v] = i
    }

    dp := make([][]int, n)
    for i := range dp {
        dp[i] = make([]int, n)
    }

    ans := 0

    for j := 0; j < n; j++ {
        for i := 0; i < j; i++ {
            prev := arr[j] - arr[i]

            if prev < arr[i] {
                if k, ok := index[prev]; ok {
                    dp[i][j] = dp[k][i] + 1
                    if dp[i][j] > ans {
                        ans = dp[i][j]
                    }
                } else {
                    dp[i][j] = 2
                }
            } else {
                dp[i][j] = 2
            }
        }
    }

    if ans < 3 {
        return 0
    }

    return ans
}
