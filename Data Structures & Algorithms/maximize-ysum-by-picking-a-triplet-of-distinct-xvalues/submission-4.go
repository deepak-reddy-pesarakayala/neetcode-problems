func maxSumDistinctTriplet(x []int, y []int) int {
    best := make(map[int]int)

    for i := 0; i < len(x); i++ {
        if val, ok := best[x[i]]; !ok || y[i] > val {
            best[x[i]] = y[i]
        }
    }

    if len(best) < 3 {
        return -1
    }

    first, second, third := 0, 0, 0

    for _, val := range best {
        if val > first {
            third = second
            second = first
            first = val
        } else if val > second {
            third = second
            second = val
        } else if val > third {
            third = val
        }
    }

    return first + second + third
}