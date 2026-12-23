class Solution {
    fun minInsertions(s: String): Int {
        val n = s.length
        val dp = Array(n) { IntArray(n) }

        for (len in 2..n) {
            for (i in 0..n - len) {
                val j = i + len - 1

                dp[i][j] = if (s[i] == s[j]) {
                    if (len == 2) 0 else dp[i + 1][j - 1]
                } else {
                    1 + minOf(dp[i + 1][j], dp[i][j - 1])
                }
            }
        }

        return dp[0][n - 1]
    }
}