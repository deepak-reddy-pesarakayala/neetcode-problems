func eliminateMaximum(dist []int, speed []int) int {
    n := len(dist)
    arrival := make([]int, n)

    for i := 0; i < n; i++ {
        arrival[i] = (dist[i] + speed[i] - 1) / speed[i]
    }

    sort.Ints(arrival)

    for i := 0; i < n; i++ {
        if arrival[i] <= i {
            return i
        }
    }

    return n
}