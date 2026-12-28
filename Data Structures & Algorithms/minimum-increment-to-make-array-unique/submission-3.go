func minIncrementForUnique(nums []int) int {
    sort.Ints(nums)

    moves := 0

    for i := 1; i < len(nums); i++ {
        if nums[i] <= nums[i-1] {
            next := nums[i-1] + 1
            moves += next - nums[i]
            nums[i] = next
        }
    }

    return moves
}