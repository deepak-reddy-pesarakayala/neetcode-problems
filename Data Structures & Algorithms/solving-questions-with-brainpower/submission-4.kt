class Solution {
    fun mostPoints(questions: Array<IntArray>): Long {
        val n = questions.size
        val dp = LongArray(n + 1)

        for (i in n - 1 downTo 0) {
            val next = i + questions[i][1] + 1
            val solve = questions[i][0].toLong() +
                if (next < n) dp[next] else 0L

            val skip = dp[i + 1]

            dp[i] = maxOf(solve, skip)
        }

        return dp[0]
    }
}