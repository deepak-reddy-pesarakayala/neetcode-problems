class Solution {
    fun minCost(n: Int, cuts: IntArray): Int {
        val arr = (cuts + intArrayOf(0, n)).sorted()
        val m = arr.size

        val dp = Array(m) { IntArray(m) }

        for (len in 2 until m) {
            for (i in 0 until m - len) {
                val j = i + len
                var best = Int.MAX_VALUE

                for (k in i + 1 until j) {
                    val cost = arr[j] - arr[i] + dp[i][k] + dp[k][j]
                    best = minOf(best, cost)
                }

                dp[i][j] = if (best == Int.MAX_VALUE) 0 else best
            }
        }

        return dp[0][m - 1]
    }
}