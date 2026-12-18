class Solution {
    fun numWays(steps: Int, arrLen: Int): Int {
        val mod = 1_000_000_007
        val size = minOf(arrLen, steps / 2 + 1)

        var dp = IntArray(size)
        dp[0] = 1

        repeat(steps) {
            val next = IntArray(size)

            for (i in 0 until size) {
                next[i] = dp[i]

                if (i > 0) {
                    next[i] = (next[i] + dp[i - 1]) % mod
                }

                if (i < size - 1) {
                    next[i] = (next[i] + dp[i + 1]) % mod
                }
            }

            dp = next
        }

        return dp[0]
    }
}