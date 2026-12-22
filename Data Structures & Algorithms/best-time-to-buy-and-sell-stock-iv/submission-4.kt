class Solution {
    fun maxProfit(k: Int, prices: IntArray): Int {
        val n = prices.size

        if (n < 2) return 0

        if (k >= n / 2) {
            var profit = 0
            for (i in 1 until n) {
                if (prices[i] > prices[i - 1]) {
                    profit += prices[i] - prices[i - 1]
                }
            }
            return profit
        }

        val buy = IntArray(k + 1) { Int.MIN_VALUE }
        val sell = IntArray(k + 1)

        for (price in prices) {
            for (j in 1..k) {
                buy[j] = maxOf(buy[j], sell[j - 1] - price)
                sell[j] = maxOf(sell[j], buy[j] + price)
            }
        }

        return sell[k]
    }
}