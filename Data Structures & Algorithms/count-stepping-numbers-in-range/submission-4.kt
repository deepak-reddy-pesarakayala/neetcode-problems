class Solution {
    private val MOD = 1_000_000_007L

    fun countSteppingNumbers(low: String, high: String): Int {
        fun count(bound: String): Long {
            val memo = Array(bound.length) {
                Array(11) { LongArray(2) { -1L } }
            }

            fun dfs(pos: Int, prev: Int, started: Boolean, tight: Boolean): Long {
                if (pos == bound.length) {
                    return if (started) 1L else 0L
                }

                val prevIndex = prev
                if (!tight && memo[pos][prevIndex][if (started) 1 else 0] != -1L) {
                    return memo[pos][prevIndex][if (started) 1 else 0]
                }

                val limit = if (tight) bound[pos] - '0' else 9
                var result = 0L

                for (digit in 0..limit) {
                    val nextStarted = started || digit != 0

                    if (nextStarted && started && kotlin.math.abs(digit - prev) != 1) {
                        continue
                    }

                    result = (result + dfs(
                        pos + 1,
                        if (nextStarted) digit else 10,
                        nextStarted,
                        tight && digit == limit
                    )) % MOD
                }

                if (!tight) {
                    memo[pos][prevIndex][if (started) 1 else 0] = result
                }

                return result
            }

            return dfs(0, 10, false, true)
        }

        fun decrement(s: String): String {
            val chars = s.toCharArray()
            var i = chars.lastIndex

            while (i >= 0 && chars[i] == '0') {
                chars[i] = '9'
                i--
            }

            if (i >= 0) chars[i]--

            return chars.concatToString().trimStart('0').ifEmpty { "0" }
        }

        val highCount = count(high)
        val lowCount = count(decrement(low))

        return ((highCount - lowCount + MOD) % MOD).toInt()
    }
}