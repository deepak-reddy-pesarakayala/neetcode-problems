class Solution {
    fun numWays(words: Array<String>, target: String): Int {
        val mod = 1_000_000_007L
        val m = words[0].length
        val n = target.length

        if (n > m) return 0

        val freq = Array(m) { IntArray(26) }

        for (word in words) {
            for (j in 0 until m) {
                freq[j][word[j] - 'a']++
            }
        }

        val dp = LongArray(n + 1)
        dp[0] = 1L

        for (j in 0 until m) {
            for (i in minOf(n, j + 1) downTo 1) {
                val count = freq[j][target[i - 1] - 'a']
                dp[i] = (dp[i] + dp[i - 1] * count) % mod
            }
        }

        return dp[n].toInt()
    }
}