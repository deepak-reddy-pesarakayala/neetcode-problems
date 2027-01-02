class Solution {
    fun maxScoreSightseeingPair(values: IntArray): Int {
        var maxLeft = values[0]
        var ans = Int.MIN_VALUE

        for (j in 1 until values.size) {
            ans = maxOf(ans, maxLeft + values[j] - j)
            maxLeft = maxOf(maxLeft, values[j] + j)
        }

        return ans
    }
}