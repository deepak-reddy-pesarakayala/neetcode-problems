func twoCitySchedCost(costs [][]int) int {
    sort.Slice(costs, func(i, j int) bool {
        return costs[i][0]-costs[i][1] < costs[j][0]-costs[j][1]
    })

    total := 0
    n := len(costs) / 2

    for i := 0; i < len(costs); i++ {
        if i < n {
            total += costs[i][0]
        } else {
            total += costs[i][1]
        }
    }

    return total
}