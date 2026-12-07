class Solution {
    fun longestObstacleCourseAtEachPosition(obstacles: IntArray): IntArray {
        val n = obstacles.size
        val tails = IntArray(n)
        val ans = IntArray(n)
        var size = 0

        for (i in 0 until n) {
            val value = obstacles[i]

            var left = 0
            var right = size

            while (left < right) {
                val mid = left + (right - left) / 2

                if (tails[mid] <= value) {
                    left = mid + 1
                } else {
                    right = mid
                }
            }

            tails[left] = value

            if (left == size) {
                size++
            }

            ans[i] = left + 1
        }

        return ans
    }
}
