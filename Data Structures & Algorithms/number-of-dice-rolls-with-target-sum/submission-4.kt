class Solution {
    fun numRollsToTarget(n: Int, k: Int, target: Int): Int {
        val mod = 1_000_000_007
        var dp = IntArray(target + 1)
        dp[0] = 1

        for (i in 1..n) {
            val next = IntArray(target + 1)

            for (sum in 1..target) {
                for (face in 1..k) {
                    if (sum >= face) {
                        next[sum] = (next[sum] + dp[sum - face].toLong()).rem(mod).toInt()
                    }
                }
            }

            dp = next
        }

        return dp[target]
    }
}
