class Solution {
    fun checkRecord(n: Int): Int {
        val mod = 1_000_000_007L
        val dp = Array(n + 1) { Array(2) { LongArray(3) } }

        dp[0][0][0] = 1L

        for (i in 0 until n) {
            for (a in 0..1) {
                for (l in 0..2) {
                    val ways = dp[i][a][l]

                    dp[i + 1][a][0] =
                        (dp[i + 1][a][0] + ways) % mod

                    if (a == 0) {
                        dp[i + 1][1][0] =
                            (dp[i + 1][1][0] + ways) % mod
                    }

                    if (l < 2) {
                        dp[i + 1][a][l + 1] =
                            (dp[i + 1][a][l + 1] + ways) % mod
                    }
                }
            }
        }

        var answer = 0L

        for (a in 0..1) {
            for (l in 0..2) {
                answer = (answer + dp[n][a][l]) % mod
            }
        }

        return answer.toInt()
    }
}