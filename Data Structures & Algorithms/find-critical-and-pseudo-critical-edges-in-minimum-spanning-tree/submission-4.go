func findCriticalAndPseudoCriticalEdges(n int, edges [][]int) [][]int {
    type Edge struct {
        u, v, w, id int
    }

    arr := make([]Edge, len(edges))
    for i, e := range edges {
        arr[i] = Edge{e[0], e[1], e[2], i}
    }

    sort.Slice(arr, func(i, j int) bool {
        return arr[i].w < arr[j].w
    })

    var mst func(int, int) int

    mst = func(skip, force int) int {
        parent := make([]int, n)
        rank := make([]int, n)

        for i := range parent {
            parent[i] = i
        }

        var find func(int) int
        find = func(x int) int {
            if parent[x] != x {
                parent[x] = find(parent[x])
            }
            return parent[x]
        }

        union := func(a, b int) bool {
            pa, pb := find(a), find(b)

            if pa == pb {
                return false
            }

            if rank[pa] < rank[pb] {
                pa, pb = pb, pa
            }

            parent[pb] = pa
            if rank[pa] == rank[pb] {
                rank[pa]++
            }

            return true
        }

        total := 0
        count := 0

        if force != -1 {
            e := arr[force]
            union(e.u, e.v)
            total += e.w
            count++
        }

        for i, e := range arr {
            if i == skip || i == force {
                continue
            }

            if union(e.u, e.v) {
                total += e.w
                count++
            }
        }

        if count != n-1 {
            return int(1 << 60)
        }

        return total
    }

    base := mst(-1, -1)

    critical := []int{}
    pseudo := []int{}

    for i, e := range arr {
        if mst(i, -1) > base {
            critical = append(critical, e.id)
        } else if mst(-1, i) == base {
            pseudo = append(pseudo, e.id)
        }
    }

    return [][]int{critical, pseudo}
}