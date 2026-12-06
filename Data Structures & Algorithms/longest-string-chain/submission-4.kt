class Solution {
    fun longestStrChain(words: Array<String>): Int {
        words.sortBy { it.length }

        val dp = HashMap<String, Int>()
        var ans = 1

        for (word in words) {
            var best = 1

            for (i in word.indices) {
                val prev = word.removeRange(i, i + 1)
                best = maxOf(best, (dp[prev] ?: 0) + 1)
            }

            dp[word] = maxOf(dp[word] ?: 0, best)
            ans = maxOf(ans, dp[word]!!)
        }

        return ans
    }
}