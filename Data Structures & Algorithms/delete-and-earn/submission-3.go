func deleteAndEarn(nums []int) int {
    points := make([]int, 10001)

    for _, num := range nums {
        points[num] += num
    }

    take, skip := 0, 0

    for i := 1; i <= 10000; i++ {
        take, skip = skip+points[i], max(take, skip)
    }

    return max(take, skip)
}