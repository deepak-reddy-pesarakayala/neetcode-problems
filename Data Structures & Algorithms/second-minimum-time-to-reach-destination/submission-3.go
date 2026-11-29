func secondMinimum(n int, edges [][]int, time int, change int) int {
    graph := make([][]int, n+1)

    for _, e := range edges {
        u, v := e[0], e[1]
        graph[u] = append(graph[u], v)
        graph[v] = append(graph[v], u)
    }

    const INF = int(1 << 60)

    dist1 := make([]int, n+1)
    dist2 := make([]int, n+1)

    for i := 1; i <= n; i++ {
        dist1[i] = INF
        dist2[i] = INF
    }

    type State struct {
        node, steps int
    }

    queue := []State{{1, 0}}
    dist1[1] = 0

    for head := 0; head < len(queue); head++ {
        cur := queue[head]

        if cur.node == n && cur.steps == dist2[n] {
            break
        }

        for _, v := range graph[cur.node] {
            next := cur.steps + 1

            if next < dist1[v] {
                dist2[v] = dist1[v]
                dist1[v] = next
                queue = append(queue, State{v, next})
            } else if next > dist1[v] && next < dist2[v] {
                dist2[v] = next
                queue = append(queue, State{v, next})
            }
        }
    }

    currentTime := 0

    for i := 0; i < dist2[n]; i++ {
        if (currentTime/change)%2 == 1 {
            currentTime = (currentTime/change + 1) * change
        }

        currentTime += time
    }

    return currentTime
}