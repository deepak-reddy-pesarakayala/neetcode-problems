class Solution {
    fun minimizeArrayValue(nums: IntArray): Int {
        var sum = 0L
        var ans = 0L

        for (i in nums.indices) {
            sum += nums[i]
            ans = maxOf(ans, (sum + i) / (i + 1))
        }

        return ans.toInt()
    }
}