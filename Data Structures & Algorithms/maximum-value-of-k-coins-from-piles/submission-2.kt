class Solution {
    fun maxValueOfCoins(piles: Array<IntArray>, k: Int): Int {
        val dp = IntArray(k + 1)

        for (pile in piles) {
            val prefix = IntArray(pile.size + 1)

            for (i in pile.indices) {
                prefix[i + 1] = prefix[i] + pile[i]
            }

            for (j in k downTo 1) {
                for (x in 1..minOf(j, pile.size)) {
                    dp[j] = maxOf(dp[j], dp[j - x] + prefix[x])
                }
            }
        }

        return dp[k]
    }
}