class Solution {
    fun findNumberOfLIS(nums: IntArray): Int {
        val n = nums.size
        val length = IntArray(n) { 1 }
        val count = IntArray(n) { 1 }

        var maxLength = 1

        for (i in 0 until n) {
            for (j in 0 until i) {
                if (nums[j] < nums[i]) {
                    if (length[j] + 1 > length[i]) {
                        length[i] = length[j] + 1
                        count[i] = count[j]
                    } else if (length[j] + 1 == length[i]) {
                        count[i] += count[j]
                    }
                }
            }

            maxLength = maxOf(maxLength, length[i])
        }

        var answer = 0

        for (i in 0 until n) {
            if (length[i] == maxLength) {
                answer += count[i]
            }
        }

        return answer
    }
}