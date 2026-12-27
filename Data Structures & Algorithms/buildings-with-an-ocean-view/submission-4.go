func findBuildings(heights []int) []int {
    result := []int{}
    maxHeight := 0

    for i := len(heights) - 1; i >= 0; i-- {
        if heights[i] > maxHeight {
            result = append(result, i)
            maxHeight = heights[i]
        }
    }

    for i, j := 0, len(result)-1; i < j; i, j = i+1, j-1 {
        result[i], result[j] = result[j], result[i]
    }

    return result
}