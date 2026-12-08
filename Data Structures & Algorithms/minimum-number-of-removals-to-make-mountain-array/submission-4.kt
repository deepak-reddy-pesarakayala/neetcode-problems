class Solution {
    fun minimumMountainRemovals(nums: IntArray): Int {
        val n = nums.size
        val left = IntArray(n) { 1 }
        val right = IntArray(n) { 1 }

        for (i in 0 until n) {
            for (j in 0 until i) {
                if (nums[j] < nums[i]) {
                    left[i] = maxOf(left[i], left[j] + 1)
                }
            }
        }

        for (i in n - 1 downTo 0) {
            for (j in i + 1 until n) {
                if (nums[j] < nums[i]) {
                    right[i] = maxOf(right[i], right[j] + 1)
                }
            }
        }

        var maxMountain = 0

        for (i in 1 until n - 1) {
            if (left[i] > 1 && right[i] > 1) {
                maxMountain = maxOf(
                    maxMountain,
                    left[i] + right[i] - 1
                )
            }
        }

        return n - maxMountain
    }
}