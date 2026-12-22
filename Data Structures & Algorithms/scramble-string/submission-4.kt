class Solution {
    fun isScramble(s1: String, s2: String): Boolean {
        val memo = HashMap<String, Boolean>()

        fun solve(i: Int, j: Int, len: Int): Boolean {
            val key = "$i,$j,$len"
            memo[key]?.let { return it }

            if (s1.substring(i, i + len) == s2.substring(j, j + len)) {
                memo[key] = true
                return true
            }

            val a = s1.substring(i, i + len).toCharArray()
            val b = s2.substring(j, j + len).toCharArray()
            a.sort()
            b.sort()

            if (!a.contentEquals(b)) {
                memo[key] = false
                return false
            }

            for (k in 1 until len) {
                if (solve(i, j, k) &&
                    solve(i + k, j + k, len - k)
                ) {
                    memo[key] = true
                    return true
                }

                if (solve(i, j + len - k, k) &&
                    solve(i + k, j, len - k)
                ) {
                    memo[key] = true
                    return true
                }
            }

            memo[key] = false
            return false
        }

        return solve(0, 0, s1.length)
    }
}