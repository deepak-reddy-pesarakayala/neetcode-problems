class Solution {
    fun maxSumMinProduct(nums: IntArray): Int {
        val n = nums.size
        val prefix = LongArray(n + 1)

        for (i in 0 until n) {
            prefix[i + 1] = prefix[i] + nums[i]
        }

        val left = IntArray(n)
        val right = IntArray(n)
        val stack = ArrayDeque<Int>()

        for (i in 0 until n) {
            while (stack.isNotEmpty() && nums[stack.last()] >= nums[i]) {
                stack.removeLast()
            }

            left[i] = if (stack.isEmpty()) -1 else stack.last()
            stack.addLast(i)
        }

        stack.clear()

        for (i in n - 1 downTo 0) {
            while (stack.isNotEmpty() && nums[stack.last()] >= nums[i]) {
                stack.removeLast()
            }

            right[i] = if (stack.isEmpty()) n else stack.last()
            stack.addLast(i)
        }

        var maxProduct = 0L

        for (i in 0 until n) {
            val sum = prefix[right[i]] - prefix[left[i] + 1]
            val product = nums[i].toLong() * sum
            maxProduct = maxOf(maxProduct, product)
        }

        return (maxProduct % 1_000_000_007L).toInt()
    }
}