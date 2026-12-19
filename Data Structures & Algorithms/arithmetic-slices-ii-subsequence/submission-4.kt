class Solution {
    fun numberOfArithmeticSlices(nums: IntArray): Int {
        val n = nums.size
        val dp = Array(n) { HashMap<Long, Int>() }
        var result = 0

        for (i in 0 until n) {
            for (j in 0 until i) {
                val diff = nums[i].toLong() - nums[j].toLong()

                val count = dp[j][diff] ?: 0

                result += count

                dp[i][diff] = (dp[i][diff] ?: 0) + count + 1
            }
        }

        return result
    }
}
