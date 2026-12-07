func longestObstacleCourseAtEachPosition(obstacles []int) []int {
    tails := []int{}
    ans := make([]int, len(obstacles))

    for i, x := range obstacles {
        left, right := 0, len(tails)

        for left < right {
            mid := left + (right-left)/2

            if tails[mid] > x {
                right = mid
            } else {
                left = mid + 1
            }
        }

        ans[i] = left + 1

        if left == len(tails) {
            tails = append(tails, x)
        } else {
            tails[left] = x
        }
    }

    return ans
}
