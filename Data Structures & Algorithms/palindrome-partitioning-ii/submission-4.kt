class Solution {
    fun minCut(s: String): Int {
        val n = s.length
        val dp = IntArray(n) { it }

        for (center in 0 until n) {
            var left = center
            var right = center

            while (left >= 0 && right < n && s[left] == s[right]) {
                dp[right] = minOf(
                    dp[right],
                    if (left == 0) 0 else dp[left - 1] + 1
                )
                left--
                right++
            }

            left = center
            right = center + 1

            while (left >= 0 && right < n && s[left] == s[right]) {
                dp[right] = minOf(
                    dp[right],
                    if (left == 0) 0 else dp[left - 1] + 1
                )
                left--
                right++
            }
        }

        return dp[n - 1]
    }
}