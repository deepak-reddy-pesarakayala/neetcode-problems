class Solution {
    fun checkPartitioning(s: String): Boolean {
        val n = s.length
        val dp = Array(n) { BooleanArray(n) }

        for (i in n - 1 downTo 0) {
            for (j in i until n) {
                dp[i][j] = s[i] == s[j] &&
                    (j - i <= 2 || dp[i + 1][j - 1])
            }
        }

        for (i in 0 until n - 2) {
            if (!dp[0][i]) continue

            for (j in i + 1 until n - 1) {
                if (dp[i + 1][j] && dp[j + 1][n - 1]) {
                    return true
                }
            }
        }

        return false
    }
}