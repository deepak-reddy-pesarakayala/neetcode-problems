func canTraverseAllPairs(nums []int) bool {
    n := len(nums)
    if n == 1 {
        return true
    }

    for _, v := range nums {
        if v == 1 {
            return false
        }
    }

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

    union := func(a, b int) {
        pa, pb := find(a), find(b)
        if pa == pb {
            return
        }
        if rank[pa] < rank[pb] {
            pa, pb = pb, pa
        }
        parent[pb] = pa
        if rank[pa] == rank[pb] {
            rank[pa]++
        }
    }

    maxVal := 100000
    primeOwner := make([]int, maxVal+1)
    for i := range primeOwner {
        primeOwner[i] = -1
    }

    for i, num := range nums {
        x := num

        for p := 2; p*p <= x; p++ {
            if x%p == 0 {
                if primeOwner[p] == -1 {
                    primeOwner[p] = i
                } else {
                    union(i, primeOwner[p])
                }

                for x%p == 0 {
                    x /= p
                }
            }
        }

        if x > 1 {
            if primeOwner[x] == -1 {
                primeOwner[x] = i
            } else {
                union(i, primeOwner[x])
            }
        }
    }

    root := find(0)
    for i := 1; i < n; i++ {
        if find(i) != root {
            return false
        }
    }

    return true
}