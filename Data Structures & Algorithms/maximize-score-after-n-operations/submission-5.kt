class Solution {
    fun maxScore(nums: IntArray): Int {
        val n = nums.size
        val size = 1 shl n
        val dp = IntArray(size)
        val gcd = Array(n) { IntArray(n) }

        for (i in 0 until n) {
            for (j in i + 1 until n) {
                gcd[i][j] = getGcd(nums[i], nums[j])
            }
        }

        for (mask in 0 until size) {
            val count = Integer.bitCount(mask)

            if (count % 2 != 0) continue

            val operation = count / 2 + 1

            for (i in 0 until n) {
                if ((mask and (1 shl i)) != 0) continue

                for (j in i + 1 until n) {
                    if ((mask and (1 shl j)) != 0) continue

                    val nextMask = mask or (1 shl i) or (1 shl j)

                    dp[nextMask] = maxOf(
                        dp[nextMask],
                        dp[mask] + operation * gcd[i][j]
                    )
                }
            }
        }

        return dp[size - 1]
    }

    private fun getGcd(a: Int, b: Int): Int {
        var x = a
        var y = b

        while (y != 0) {
            val temp = y
            y = x % y
            x = temp
        }

        return x
    }
}
