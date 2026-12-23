class Solution {
    fun connectTwoGroups(cost: List<List<Int>>): Int {
        val m = cost.size
        val n = cost[0].size
        val size = 1 shl n
        val inf = 1_000_000_000

        val minCost = IntArray(n) { j ->
            (0 until m).minOf { i -> cost[i][j] }
        }

        var dp = IntArray(size) { inf }
        dp[0] = 0

        for (i in 0 until m) {
            val next = IntArray(size) { inf }

            for (mask in 0 until size) {
                if (dp[mask] == inf) continue

                for (j in 0 until n) {
                    val newMask = mask or (1 shl j)
                    next[newMask] = minOf(
                        next[newMask],
                        dp[mask] + cost[i][j]
                    )
                }
            }

            dp = next
        }

        var ans = inf

        for (mask in 0 until size) {
            var extra = 0

            for (j in 0 until n) {
                if ((mask and (1 shl j)) == 0) {
                    extra += minCost[j]
                }
            }

            ans = minOf(ans, dp[mask] + extra)
        }

        return ans
    }
}