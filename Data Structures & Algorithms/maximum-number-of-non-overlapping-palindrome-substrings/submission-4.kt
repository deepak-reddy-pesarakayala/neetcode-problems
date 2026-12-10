class Solution {
    fun maxPalindromes(s: String, k: Int): Int {
        val n = s.length
        val isPal = Array(n) { BooleanArray(n) }

        for (i in n - 1 downTo 0) {
            for (j in i until n) {
                isPal[i][j] = s[i] == s[j] &&
                    (j - i < 2 || isPal[i + 1][j - 1])
            }
        }

        val dp = IntArray(n + 1)

        for (i in 1..n) {
            dp[i] = dp[i - 1]

            for (len in k..i) {
                val left = i - len

                if (isPal[left][i - 1]) {
                    dp[i] = maxOf(dp[i], dp[left] + 1)
                }
            }
        }

        return dp[n]
    }
}
