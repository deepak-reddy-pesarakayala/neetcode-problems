func magnificentSets(n int, edges [][]int) int {
    graph := make([][]int, n)

    for _, e := range edges {
        u, v := e[0]-1, e[1]-1
        graph[u] = append(graph[u], v)
        graph[v] = append(graph[v], u)
    }

    visited := make([]bool, n)
    answer := 0

    for i := 0; i < n; i++ {
        if visited[i] {
            continue
        }

        component := []int{i}
        visited[i] = true

        for head := 0; head < len(component); head++ {
            u := component[head]
            for _, v := range graph[u] {
                if !visited[v] {
                    visited[v] = true
                    component = append(component, v)
                }
            }
        }

        best := 0

        for _, start := range component {
            dist := make([]int, n)
            for j := range dist {
                dist[j] = -1
            }

            queue := []int{start}
            dist[start] = 1
            maxDist := 1

            for head := 0; head < len(queue); head++ {
                u := queue[head]

                for _, v := range graph[u] {
                    if dist[v] == -1 {
                        dist[v] = dist[u] + 1
                        if dist[v] > maxDist {
                            maxDist = dist[v]
                        }
                        queue = append(queue, v)
                    } else if dist[v] == dist[u] {
                        return -1
                    }
                }
            }

            if maxDist > best {
                best = maxDist
            }
        }

        answer += best
    }

    return answer
}