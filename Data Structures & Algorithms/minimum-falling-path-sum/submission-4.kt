class Solution {
    fun minFallingPathSum(matrix: Array<IntArray>): Int {
        val n = matrix.size
        val dp = Array(n) { IntArray(n) }

        for (j in 0 until n) {
            dp[0][j] = matrix[0][j]
        }

        for (i in 1 until n) {
            for (j in 0 until n) {
                var minVal = dp[i - 1][j]

                if (j > 0) {
                    minVal = minOf(minVal, dp[i - 1][j - 1])
                }

                if (j < n - 1) {
                    minVal = minOf(minVal, dp[i - 1][j + 1])
                }

                dp[i][j] = matrix[i][j] + minVal
            }
        }

        return dp[n - 1].minOrNull()!!
    }
}
