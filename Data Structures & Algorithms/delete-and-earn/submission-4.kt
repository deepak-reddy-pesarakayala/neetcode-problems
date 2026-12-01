class Solution {
    fun deleteAndEarn(nums: IntArray): Int {
        val points = IntArray(10001)

        for (num in nums) {
            points[num] += num
        }

        var prev2 = 0
        var prev1 = 0

        for (i in 1..10000) {
            val current = maxOf(prev1, prev2 + points[i])

            prev2 = prev1
            prev1 = current
        }

        return prev1
    }
}