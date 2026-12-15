class Solution {
    fun longestIdealString(s: String, k: Int): Int {
        val dp = IntArray(26)

        for (ch in s) {
            val c = ch - 'a'
            var best = 0

            val left = maxOf(0, c - k)
            val right = minOf(25, c + k)

            for (j in left..right) {
                best = maxOf(best, dp[j])
            }

            dp[c] = best + 1
        }

        return dp.maxOrNull()!!
    }
}