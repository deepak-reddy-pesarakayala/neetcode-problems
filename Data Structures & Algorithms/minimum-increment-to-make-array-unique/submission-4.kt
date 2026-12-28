class Solution {
    fun minIncrementForUnique(nums: IntArray): Int {
        nums.sort()

        var moves = 0
        var next = 0

        for (num in nums) {
            if (num < next) {
                moves += next - num
                next++
            } else {
                next = num + 1
            }
        }

        return moves
    }
}