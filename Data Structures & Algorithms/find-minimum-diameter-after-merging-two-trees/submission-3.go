func minimumDiameterAfterMerge(edges1 [][]int, edges2 [][]int) int {
    diameter := func(edges [][]int) int {
        n := len(edges) + 1
        graph := make([][]int, n)

        for _, e := range edges {
            u, v := e[0], e[1]
            graph[u] = append(graph[u], v)
            graph[v] = append(graph[v], u)
        }

        bfs := func(start int) (int, int) {
            dist := make([]int, n)
            for i := range dist {
                dist[i] = -1
            }

            queue := []int{start}
            dist[start] = 0
            farthest := start

            for head := 0; head < len(queue); head++ {
                u := queue[head]

                if dist[u] > dist[farthest] {
                    farthest = u
                }

                for _, v := range graph[u] {
                    if dist[v] == -1 {
                        dist[v] = dist[u] + 1
                        queue = append(queue, v)
                    }
                }
            }

            return farthest, dist[farthest]
        }

        farthest, _ := bfs(0)
        _, d := bfs(farthest)

        return d
    }

    d1 := diameter(edges1)
    d2 := diameter(edges2)

    r1 := (d1 + 1) / 2
    r2 := (d2 + 1) / 2

    result := r1 + r2 + 1

    if d1 > result {
        result = d1
    }

    if d2 > result {
        result = d2
    }

    return result
}