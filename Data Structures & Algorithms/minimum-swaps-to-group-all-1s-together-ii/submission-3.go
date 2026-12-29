func minSwaps(nums []int) int {
    n := len(nums)
    ones := 0

    for _, num := range nums {
        if num == 1 {
            ones++
        }
    }

    if ones == 0 {
        return 0
    }

    zeros := 0

    for i := 0; i < ones; i++ {
        if nums[i] == 0 {
            zeros++
        }
    }

    minZeros := zeros

    for i := 1; i < n; i++ {
        if nums[i-1] == 0 {
            zeros--
        }

        if nums[(i+ones-1)%n] == 0 {
            zeros++
        }

        if zeros < minZeros {
            minZeros = zeros
        }
    }

    return minZeros
}