class Solution {
    fun minOperations(nums: IntArray): Int {
        val n = nums.size
        var operations = 0

        for (i in 0 until n - 2) {
            if (nums[i] == 0) {
                nums[i] = 1 - nums[i]
                nums[i + 1] = 1 - nums[i + 1]
                nums[i + 2] = 1 - nums[i + 2]
                operations++
            }
        }

        for (num in nums) {
            if (num == 0) return -1
        }

        return operations
    }
}