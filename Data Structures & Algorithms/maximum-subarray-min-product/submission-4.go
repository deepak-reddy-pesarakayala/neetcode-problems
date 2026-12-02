func maxSumMinProduct(nums []int) int {
    n := len(nums)
    mod := int64(1000000007)

    prefix := make([]int64, n+1)
    for i := 0; i < n; i++ {
        prefix[i+1] = prefix[i] + int64(nums[i])
    }

    left := make([]int, n)
    right := make([]int, n)
    stack := []int{}

    for i := 0; i < n; i++ {
        for len(stack) > 0 && nums[stack[len(stack)-1]] >= nums[i] {
            stack = stack[:len(stack)-1]
        }

        left[i] = -1
        if len(stack) > 0 {
            left[i] = stack[len(stack)-1]
        }

        stack = append(stack, i)
    }

    stack = []int{}

    for i := n - 1; i >= 0; i-- {
        for len(stack) > 0 && nums[stack[len(stack)-1]] > nums[i] {
            stack = stack[:len(stack)-1]
        }

        right[i] = n
        if len(stack) > 0 {
            right[i] = stack[len(stack)-1]
        }

        stack = append(stack, i)
    }

    var ans int64

    for i := 0; i < n; i++ {
        sum := prefix[right[i]] - prefix[left[i]+1]
        product := int64(nums[i]) * sum

        if product > ans {
            ans = product
        }
    }

    return int(ans % mod)
}