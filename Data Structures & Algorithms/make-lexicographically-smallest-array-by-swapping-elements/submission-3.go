func lexicographicallySmallestArray(nums []int, limit int) []int {
    n := len(nums)

    pairs := make([][2]int, n)
    for i, v := range nums {
        pairs[i] = [2]int{v, i}
    }

    sort.Slice(pairs, func(i, j int) bool {
        return pairs[i][0] < pairs[j][0]
    })

    result := make([]int, n)

    for i := 0; i < n; {
        j := i + 1

        for j < n && pairs[j][0]-pairs[j-1][0] <= limit {
            j++
        }

        indices := make([]int, j-i)
        for k := i; k < j; k++ {
            indices[k-i] = pairs[k][1]
        }

        sort.Ints(indices)

        for k := 0; k < len(indices); k++ {
            result[indices[k]] = pairs[i+k][0]
        }

        i = j
    }

    return result
}