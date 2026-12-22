func maxProfit(k int, prices []int) int {
    n := len(prices)

    if k >= n/2 {
        profit := 0
        for i := 1; i < n; i++ {
            if prices[i] > prices[i-1] {
                profit += prices[i] - prices[i-1]
            }
        }
        return profit
    }

    buy := make([]int, k+1)
    sell := make([]int, k+1)

    for i := 1; i <= k; i++ {
        buy[i] = -prices[0]
    }

    for i := 1; i < n; i++ {
        for j := 1; j <= k; j++ {
            if sell[j-1]-prices[i] > buy[j] {
                buy[j] = sell[j-1] - prices[i]
            }
            if buy[j]+prices[i] > sell[j] {
                sell[j] = buy[j] + prices[i]
            }
        }
    }

    return sell[k]
}