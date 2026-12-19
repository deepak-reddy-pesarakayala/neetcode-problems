class Solution {
    fun getLengthOfOptimalCompression(s: String, k: Int): Int {
        val n = s.length
        val dp = Array(n + 1) { IntArray(k + 1) { 10000 } }

        dp[n][0] = 0

        for (i in n - 1 downTo 0) {
            for (j in 0..k) {
                if (j > 0) {
                    dp[i][j] = dp[i + 1][j - 1]
                }

                var count = 0
                var deleted = 0

                for (p in i until n) {
                    if (s[p] == s[i]) {
                        count++
                    } else {
                        deleted++
                    }

                    if (deleted > j) break

                    val length = when (count) {
                        1 -> 1
                        in 2..9 -> 2
                        in 10..99 -> 3
                        else -> 4
                    }

                    dp[i][j] = minOf(
                        dp[i][j],
                        length + dp[p + 1][j - deleted]
                    )
                }
            }
        }

        return dp[0][k]
    }
}
