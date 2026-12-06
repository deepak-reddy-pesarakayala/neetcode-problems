class Solution {
    fun knightDialer(n: Int): Int {
        val mod = 1_000_000_007

        val moves = arrayOf(
            intArrayOf(4, 6),
            intArrayOf(6, 8),
            intArrayOf(7, 9),
            intArrayOf(4, 8),
            intArrayOf(0, 3, 9),
            intArrayOf(),
            intArrayOf(0, 1, 7),
            intArrayOf(2, 6),
            intArrayOf(1, 3),
            intArrayOf(2, 4)
        )

        var dp = IntArray(10) { 1 }

        repeat(n - 1) {
            val next = IntArray(10)

            for (i in 0..9) {
                for (j in moves[i]) {
                    next[j] = (next[j] + dp[i]) % mod
                }
            }

            dp = next
        }

        var ans = 0
        for (count in dp) {
            ans = (ans + count) % mod
        }

        return ans
    }
}