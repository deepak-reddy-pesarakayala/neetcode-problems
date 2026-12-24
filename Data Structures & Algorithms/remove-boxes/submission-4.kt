class Solution {
    fun removeBoxes(boxes: IntArray): Int {
        val n = boxes.size
        val memo = Array(n) { Array(n) { IntArray(n) } }

        fun dp(l: Int, r: Int, k: Int): Int {
            if (l > r) return 0

            if (memo[l][r][k] != 0) {
                return memo[l][r][k]
            }

            var left = l
            var count = k

            while (left + 1 <= r && boxes[left] == boxes[left + 1]) {
                left++
                count++
            }

            var result = (count + 1) * (count + 1) + dp(left + 1, r, 0)

            for (i in left + 1..r) {
                if (boxes[i] == boxes[left]) {
                    result = maxOf(
                        result,
                        dp(left + 1, i - 1, 0) + dp(i, r, count + 1)
                    )
                }
            }

            memo[l][r][k] = result
            return result
        }

        return dp(0, n - 1, 0)
    }
}