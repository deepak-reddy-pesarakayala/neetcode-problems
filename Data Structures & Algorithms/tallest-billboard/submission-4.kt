class Solution {
    fun tallestBillboard(rods: IntArray): Int {
        val dp = HashMap<Int, Int>()
        dp[0] = 0

        for (rod in rods) {
            val next = HashMap(dp)

            for ((diff, height) in dp) {
                next[diff + rod] = maxOf(
                    next[diff + rod] ?: 0,
                    height
                )

                val newDiff = kotlin.math.abs(diff - rod)
                val newHeight = height + minOf(diff, rod)

                next[newDiff] = maxOf(
                    next[newDiff] ?: 0,
                    newHeight
                )
            }

            dp.clear()
            dp.putAll(next)
        }

        return dp[0] ?: 0
    }
}