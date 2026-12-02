class Solution {
    fun validPartition(nums: IntArray): Boolean {
        val n = nums.size
        val dp = BooleanArray(n + 1)
        dp[0] = true

        for (i in 2..n) {
            if (nums[i - 1] == nums[i - 2] && dp[i - 2]) {
                dp[i] = true
            }

            if (i >= 3) {
                if (nums[i - 1] == nums[i - 2] &&
                    nums[i - 2] == nums[i - 3] && dp[i - 3]
                ) {
                    dp[i] = true
                }

                if (nums[i - 3] + 1 == nums[i - 2] &&
                    nums[i - 2] + 1 == nums[i - 1] && dp[i - 3]
                ) {
                    dp[i] = true
                }
            }
        }

        return dp[n]
    }
}