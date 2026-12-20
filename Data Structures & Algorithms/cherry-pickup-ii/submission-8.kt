class Solution {
    fun cherryPickup(grid: Array<IntArray>): Int {
        val rows = grid.size
        val cols = grid[0].size
        val neg = -1_000_000_000

        var dp = Array(cols) { IntArray(cols) { neg } }
        dp[0][cols - 1] = grid[0][0] + grid[0][cols - 1]

        for (r in 1 until rows) {
            val next = Array(cols) { IntArray(cols) { neg } }

            for (c1 in 0 until cols) {
                for (c2 in 0 until cols) {
                    var best = neg

                    for (p1 in maxOf(0, c1 - 1)..minOf(cols - 1, c1 + 1)) {
                        for (p2 in maxOf(0, c2 - 1)..minOf(cols - 1, c2 + 1)) {
                            best = maxOf(best, dp[p1][p2])
                        }
                    }

                    if (best != neg) {
                        next[c1][c2] = best + grid[r][c1] +
                            if (c1 == c2) 0 else grid[r][c2]
                    }
                }
            }

            dp = next
        }

        return dp.maxOf { it.maxOrNull()!! }
    }
}