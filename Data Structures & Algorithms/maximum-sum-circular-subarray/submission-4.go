func maxSubarraySumCircular(nums []int) int {
    total := 0
    maxSum, minSum := nums[0], nums[0]
    currMax, currMin := 0, 0

    for _, num := range nums {
        currMax += num
        if currMax > maxSum {
            maxSum = currMax
        }
        if currMax < 0 {
            currMax = 0
        }

        currMin += num
        if currMin < minSum {
            minSum = currMin
        }
        if currMin > 0 {
            currMin = 0
        }

        total += num
    }

    if maxSum < 0 {
        return maxSum
    }

    circularSum := total - minSum
    if circularSum > maxSum {
        return circularSum
    }

    return maxSum
}