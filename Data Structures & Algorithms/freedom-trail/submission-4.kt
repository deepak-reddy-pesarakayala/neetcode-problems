class Solution {
    fun findRotateSteps(ring: String, key: String): Int {
        val n = ring.length
        val m = key.length

        val positions = Array(26) { mutableListOf<Int>() }

        for (i in ring.indices) {
            positions[ring[i] - 'a'].add(i)
        }

        var dp = IntArray(n) { Int.MAX_VALUE }
        dp[0] = 0

        for (i in 0 until m) {
            val next = IntArray(n) { Int.MAX_VALUE }

            for (pos in positions[key[i] - 'a']) {
                for (prev in 0 until n) {
                    if (dp[prev] == Int.MAX_VALUE) continue

                    val dist = kotlin.math.abs(pos - prev)
                    val rotation = minOf(dist, n - dist)

                    next[pos] = minOf(
                        next[pos],
                        dp[prev] + rotation + 1
                    )
                }
            }

            dp = next
        }

        return dp.minOrNull()!!
    }
}