class Solution {
    fun maxSumOfThreeSubarrays(nums: IntArray, k: Int): IntArray {
        val n = nums.size
        val m = n - k + 1
        val sums = IntArray(m)

        var window = 0
        for (i in 0 until k) {
            window += nums[i]
        }
        sums[0] = window

        for (i in k until n) {
            window += nums[i] - nums[i - k]
            sums[i - k + 1] = window
        }

        val left = IntArray(m)
        var best = 0

        for (i in 0 until m) {
            if (sums[i] > sums[best]) {
                best = i
            }
            left[i] = best
        }

        val right = IntArray(m)
        best = m - 1

        for (i in m - 1 downTo 0) {
            if (sums[i] >= sums[best]) {
                best = i
            }
            right[i] = best
        }

        var ans = intArrayOf(0, 0, 0)
        var maxSum = -1

        for (j in k until m - k) {
            val i = left[j - k]
            val l = right[j + k]
            val total = sums[i] + sums[j] + sums[l]

            if (total > maxSum) {
                maxSum = total
                ans = intArrayOf(i, j, l)
            }
        }

        return ans
    }
}