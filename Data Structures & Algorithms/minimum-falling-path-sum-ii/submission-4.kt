class Solution {
    fun minFallingPathSum(grid: Array<IntArray>): Int {
        val n = grid.size
        if (n == 1) return grid[0][0]

        var dp = grid[0].clone()

        for (i in 1 until n) {
            var min1 = Int.MAX_VALUE
            var min2 = Int.MAX_VALUE
            var minIndex = -1

            for (j in 0 until n) {
                if (dp[j] < min1) {
                    min2 = min1
                    min1 = dp[j]
                    minIndex = j
                } else if (dp[j] < min2) {
                    min2 = dp[j]
                }
            }

            val next = IntArray(n)

            for (j in 0 until n) {
                next[j] = grid[i][j] + if (j == minIndex) min2 else min1
            }

            dp = next
        }

        return dp.minOrNull()!!
    }
}