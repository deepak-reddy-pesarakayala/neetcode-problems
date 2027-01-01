func findLongestChain(pairs [][]int) int {
    sort.Slice(pairs, func(i, j int) bool {
        return pairs[i][1] < pairs[j][1]
    })

    count := 0
    lastEnd := -1001

    for _, p := range pairs {
        if p[0] > lastEnd {
            count++
            lastEnd = p[1]
        }
    }

    return count
}