class Solution {
    fun minSwaps(nums: IntArray): Int {
        val n = nums.size
        val ones = nums.sum()

        if (ones <= 1) return 0

        var zeros = 0

        for (i in 0 until ones) {
            if (nums[i] == 0) zeros++
        }

        var ans = zeros

        for (i in 1 until n) {
            if (nums[i - 1] == 0) zeros--
            if (nums[(i + ones - 1) % n] == 0) zeros++

            ans = minOf(ans, zeros)
        }

        return ans
    }
}
    