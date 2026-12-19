class Solution {
    fun kInversePairs(n: Int, k: Int): Int {
        val mod = 1_000_000_007
        var dp = IntArray(k + 1)
        dp[0] = 1

        for (i in 1..n) {
            val next = IntArray(k + 1)
            next[0] = 1

            for (j in 1..k) {
                next[j] = (next[j - 1] + dp[j]) % mod

                if (j >= i) {
                    next[j] = (next[j] - dp[j - i] + mod) % mod
                }
            }

            dp = next
        }

        return dp[k]
    }
}
