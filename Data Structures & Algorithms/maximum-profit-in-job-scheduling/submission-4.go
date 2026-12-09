func jobScheduling(startTime []int, endTime []int, profit []int) int {
    n := len(startTime)

    jobs := make([][3]int, n)
    for i := 0; i < n; i++ {
        jobs[i] = [3]int{startTime[i], endTime[i], profit[i]}
    }

    sort.Slice(jobs, func(i, j int) bool {
        return jobs[i][1] < jobs[j][1]
    })

    ends := make([]int, n)
    for i := range jobs {
        ends[i] = jobs[i][1]
    }

    dp := make([]int, n+1)

    for i := 1; i <= n; i++ {
        start := jobs[i-1][0]
        p := jobs[i-1][2]

        prev := sort.Search(i-1, func(j int) bool {
            return ends[j] > start
        })

        take := dp[prev] + p
        skip := dp[i-1]

        dp[i] = max(take, skip)
    }

    return dp[n]
}