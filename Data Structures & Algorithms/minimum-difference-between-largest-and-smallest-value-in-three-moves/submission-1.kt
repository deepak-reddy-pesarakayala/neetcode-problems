class Solution {
    fun minDifference(nums: IntArray): Int {
        if (nums.size <= 4) return 0

        nums.sort()

        var ans = Int.MAX_VALUE
        val n = nums.size

        for (i in 0..3) {
            ans = minOf(ans, nums[n - 4 + i] - nums[i])
        }

        return ans
    }
}