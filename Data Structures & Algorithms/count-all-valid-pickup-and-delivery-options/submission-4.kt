class Solution {
    fun countOrders(n: Int): Int {
        val mod = 1_000_000_007L
        var ans = 1L

        for (i in 1..n) {
            ans = (ans * i * (2 * i - 1)) % mod
        }

        return ans.toInt()
    }
}