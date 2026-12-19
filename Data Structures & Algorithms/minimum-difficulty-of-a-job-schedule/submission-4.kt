class Solution {
    fun minDifficulty(jobDifficulty: IntArray, d: Int): Int {
        val n = jobDifficulty.size

        if (n < d) return -1

        val dp = Array(d + 1) { IntArray(n + 1) { Int.MAX_VALUE } }
        dp[0][0] = 0

        for (day in 1..d) {
            for (i in day..n) {
                var maxDiff = 0

                for (j in i downTo day) {
                    maxDiff = maxOf(maxDiff, jobDifficulty[j - 1])

                    if (dp[day - 1][j - 1] != Int.MAX_VALUE) {
                        dp[day][i] = minOf(
                            dp[day][i],
                            dp[day - 1][j - 1] + maxDiff
                        )
                    }
                }
            }
        }

        return dp[d][n]
    }
}
