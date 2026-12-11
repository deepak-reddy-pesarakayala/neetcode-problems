class Solution {
    fun lenLongestFibSubseq(arr: IntArray): Int {
        val n = arr.size
        val index = HashMap<Int, Int>()

        for (i in arr.indices) {
            index[arr[i]] = i
        }

        val dp = Array(n) { IntArray(n) { 2 } }
        var ans = 0

        for (j in 0 until n) {
            for (i in 0 until j) {
                val prev = arr[j] - arr[i]

                if (prev < arr[i]) {
                    val k = index[prev]

                    if (k != null) {
                        dp[i][j] = dp[k][i] + 1
                        ans = maxOf(ans, dp[i][j])
                    }
                }
            }
        }

        return if (ans >= 3) ans else 0
    }
}
