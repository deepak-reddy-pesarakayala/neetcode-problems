class Solution {
    fun rearrangeSticks(n: Int, k: Int): Int {
        val mod = 1_000_000_007L
        val dp = Array(n + 1) { LongArray(k + 1) }

        dp[0][0] = 1

        for (i in 1..n) {
            for (j in 1..minOf(i, k)) {
                dp[i][j] = (
                    dp[i - 1][j - 1] +
                    (i - 1) * dp[i - 1][j]
                ) % mod
            }
        }

        return dp[n][k].toInt()
    }
}
