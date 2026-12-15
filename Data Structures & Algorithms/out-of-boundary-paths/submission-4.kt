class Solution {
    fun findPaths(
        m: Int,
        n: Int,
        maxMove: Int,
        startRow: Int,
        startColumn: Int
    ): Int {
        val mod = 1_000_000_007
        var dp = Array(m) { IntArray(n) }
        dp[startRow][startColumn] = 1

        var result = 0L
        val directions = arrayOf(
            intArrayOf(-1, 0),
            intArrayOf(1, 0),
            intArrayOf(0, -1),
            intArrayOf(0, 1)
        )

        repeat(maxMove) {
            val next = Array(m) { IntArray(n) }

            for (i in 0 until m) {
                for (j in 0 until n) {
                    if (dp[i][j] == 0) continue

                    for (dir in directions) {
                        val r = i + dir[0]
                        val c = j + dir[1]

                        if (r !in 0 until m || c !in 0 until n) {
                            result = (result + dp[i][j]) % mod
                        } else {
                            next[r][c] = (
                                next[r][c].toLong() + dp[i][j]
                            ).rem(mod).toInt()
                        }
                    }
                }
            }

            dp = next
        }

        return result.toInt()
    }
}
