func minDifference(nums []int) int {
    n := len(nums)

    if n <= 4 {
        return 0
    }

    sort.Ints(nums)

    ans := nums[n-1] - nums[3]

    if nums[n-2]-nums[2] < ans {
        ans = nums[n-2] - nums[2]
    }

    if nums[n-3]-nums[1] < ans {
        ans = nums[n-3] - nums[1]
    }

    if nums[n-4]-nums[0] < ans {
        ans = nums[n-4] - nums[0]
    }

    return ans
}