func minimumMountainRemovals(nums []int) int {
    n := len(nums)

    left := make([]int, n)
    right := make([]int, n)

    for i := 0; i < n; i++ {
        left[i] = 1
        for j := 0; j < i; j++ {
            if nums[j] < nums[i] && left[j]+1 > left[i] {
                left[i] = left[j] + 1
            }
        }
    }

    for i := n - 1; i >= 0; i-- {
        right[i] = 1
        for j := i + 1; j < n; j++ {
            if nums[j] < nums[i] && right[j]+1 > right[i] {
                right[i] = right[j] + 1
            }
        }
    }

    longest := 0

    for i := 1; i < n-1; i++ {
        if left[i] > 1 && right[i] > 1 {
            length := left[i] + right[i] - 1
            if length > longest {
                longest = length
            }
        }
    }

    return n - longest
}