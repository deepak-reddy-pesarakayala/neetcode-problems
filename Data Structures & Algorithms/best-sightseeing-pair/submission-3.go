func maxScoreSightseeingPair(values []int) int {
    best := values[0]
    ans := 0

    for j := 1; j < len(values); j++ {
        score := best + values[j] - j

        if score > ans {
            ans = score
        }

        if values[j]+j > best {
            best = values[j] + j
        }
    }

    return ans
}