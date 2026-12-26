func minOperations(nums []int) int {
    n := len(nums)
    operations := 0

    for i := 0; i <= n-3; i++ {
        if nums[i] == 0 {
            nums[i] = 1
            nums[i+1] ^= 1
            nums[i+2] ^= 1
            operations++
        }
    }

    for i := n - 2; i < n; i++ {
        if nums[i] == 0 {
            return -1
        }
    }

    return operations
}