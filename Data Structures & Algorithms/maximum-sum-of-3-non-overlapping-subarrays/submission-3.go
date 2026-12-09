func maxSumOfThreeSubarrays(nums []int, k int) []int {
    n := len(nums)
    m := n - k + 1

    sums := make([]int, m)
    window := 0

    for i := 0; i < n; i++ {
        window += nums[i]
        if i >= k {
            window -= nums[i-k]
        }
        if i >= k-1 {
            sums[i-k+1] = window
        }
    }

    left := make([]int, m)
    best := 0
    for i := 0; i < m; i++ {
        if sums[i] > sums[best] {
            best = i
        }
        left[i] = best
    }

    right := make([]int, m)
    best = m - 1
    for i := m - 1; i >= 0; i-- {
        if sums[i] >= sums[best] {
            best = i
        }
        right[i] = best
    }

    result := []int{-1, -1, -1}
    maxTotal := -1

    for mid := k; mid < m-k; mid++ {
        l := left[mid-k]
        r := right[mid+k]
        total := sums[l] + sums[mid] + sums[r]

        if total > maxTotal {
            maxTotal = total
            result = []int{l, mid, r}
        }
    }

    return result
}