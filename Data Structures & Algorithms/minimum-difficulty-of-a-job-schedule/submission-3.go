func minDifficulty(jobDifficulty []int, d int) int {
    n := len(jobDifficulty)

    if n < d {
        return -1
    }

    inf := int(^uint(0) >> 1)
    prev := make([]int, n+1)

    for i := range prev {
        prev[i] = inf
    }
    prev[0] = 0

    for day := 1; day <= d; day++ {
        curr := make([]int, n+1)

        for i := range curr {
            curr[i] = inf
        }

        for i := day; i <= n; i++ {
            maxJob := 0

            for j := i - 1; j >= day-1; j-- {
                if jobDifficulty[j] > maxJob {
                    maxJob = jobDifficulty[j]
                }

                if prev[j] != inf {
                    cost := prev[j] + maxJob
                    if cost < curr[i] {
                        curr[i] = cost
                    }
                }
            }
        }

        prev = curr
    }

    return prev[n]
}