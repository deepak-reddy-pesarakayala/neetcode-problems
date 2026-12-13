class Solution {
    fun maxAlternatingSum(nums: IntArray): Long {
        var even = 0L
        var odd = 0L

        for (num in nums) {
            val newEven = maxOf(even, odd + num)
            val newOdd = maxOf(odd, even - num)

            even = newEven
            odd = newOdd
        }

        return even
    }
}
