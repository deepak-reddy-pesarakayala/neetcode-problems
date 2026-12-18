class Solution {
    fun paintWalls(cost: IntArray, time: IntArray): Int {
        val n = cost.size
        val inf = Int.MAX_VALUE / 2
        val dp = IntArray(n + 1) { inf }
        dp[0] = 0

        for (i in 0 until n) {
            for (j in n downTo 1) {
                dp[j] = minOf(
                    dp[j],
                    dp[maxOf(0, j - time[i] - 1)] + cost[i]
                )
            }
        }

        return dp[n]
    }
}