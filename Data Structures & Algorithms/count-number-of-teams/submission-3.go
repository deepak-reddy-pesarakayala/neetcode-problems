func numTeams(rating []int) int {
    n := len(rating)
    ans := 0

    for j := 1; j < n-1; j++ {
        leftSmaller, leftGreater := 0, 0
        rightSmaller, rightGreater := 0, 0

        for i := 0; i < j; i++ {
            if rating[i] < rating[j] {
                leftSmaller++
            } else {
                leftGreater++
            }
        }

        for k := j + 1; k < n; k++ {
            if rating[k] < rating[j] {
                rightSmaller++
            } else {
                rightGreater++
            }
        }

        ans += leftSmaller*rightGreater + leftGreater*rightSmaller
    }

    return ans
}
