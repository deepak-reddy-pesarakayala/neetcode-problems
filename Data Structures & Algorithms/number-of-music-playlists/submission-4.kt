class Solution {
    fun numMusicPlaylists(n: Int, goal: Int, k: Int): Int {
        val mod = 1_000_000_007L
        var dp = LongArray(n + 1)
        dp[0] = 1L

        for (i in 1..goal) {
            val next = LongArray(n + 1)

            for (j in 1..minOf(i, n)) {
                val addNew = dp[j - 1] * (n - j + 1)
                val replay = dp[j] * maxOf(0, j - k)

                next[j] = (addNew + replay) % mod
            }

            dp = next
        }

        return dp[n].toInt()
    }
}