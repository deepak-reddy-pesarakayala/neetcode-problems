class Solution {
    fun profitableSchemes(
        n: Int,
        minProfit: Int,
        group: IntArray,
        profit: IntArray
    ): Int {
        val mod = 1_000_000_007
        val dp = Array(n + 1) { IntArray(minProfit + 1) }

        dp[0][0] = 1

        for (i in group.indices) {
            val g = group[i]
            val p = profit[i]

            for (members in n downTo g) {
                for (earn in minProfit downTo 0) {
                    val newProfit = minOf(minProfit, earn + p)

                    dp[members][newProfit] = (
                        dp[members][newProfit].toLong() +
                        dp[members - g][earn]
                    ).rem(mod).toInt()
                }
            }
        }

        var result = 0

        for (members in 0..n) {
            result = (result + dp[members][minProfit]) % mod
        }

        return result
    }
}