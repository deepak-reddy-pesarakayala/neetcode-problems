func buildMatrix(k int, rowConditions [][]int, colConditions [][]int) [][]int {
    topoSort := func(conditions [][]int) []int {
        graph := make([][]int, k+1)
        indegree := make([]int, k+1)

        for _, c := range conditions {
            u, v := c[0], c[1]
            graph[u] = append(graph[u], v)
            indegree[v]++
        }

        queue := []int{}
        for i := 1; i <= k; i++ {
            if indegree[i] == 0 {
                queue = append(queue, i)
            }
        }

        order := []int{}

        for head := 0; head < len(queue); head++ {
            u := queue[head]
            order = append(order, u)

            for _, v := range graph[u] {
                indegree[v]--
                if indegree[v] == 0 {
                    queue = append(queue, v)
                }
            }
        }

        if len(order) != k {
            return nil
        }

        return order
    }

    rowOrder := topoSort(rowConditions)
    colOrder := topoSort(colConditions)

    if rowOrder == nil || colOrder == nil {
        return [][]int{}
    }

    rowPos := make([]int, k+1)
    colPos := make([]int, k+1)

    for i, v := range rowOrder {
        rowPos[v] = i
    }

    for i, v := range colOrder {
        colPos[v] = i
    }

    matrix := make([][]int, k)
    for i := range matrix {
        matrix[i] = make([]int, k)
    }

    for num := 1; num <= k; num++ {
        matrix[rowPos[num]][colPos[num]] = num
    }

    return matrix
}