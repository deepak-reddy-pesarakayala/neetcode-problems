class Solution {
    fun lexicographicallySmallestArray(nums: IntArray, limit: Int): IntArray {
        val sorted = nums.sorted()
        val groups = mutableListOf<MutableList<Int>>()
        val indices = mutableListOf<MutableList<Int>>()

        for (num in sorted) {
            if (groups.isEmpty() || num.toLong() - groups.last().last().toLong() > limit.toLong()) {
                groups.add(mutableListOf())
                indices.add(mutableListOf())
            }

            groups.last().add(num)
        }

        val positions = nums.indices.sortedBy { nums[it] }

        var groupIndex = 0
        var start = 0

        for (i in nums.indices) {
            if (i > 0 && sorted[i].toLong() - sorted[i - 1].toLong() > limit.toLong()) {
                groupIndex++
                start = 0
            }

            indices[groupIndex].add(positions[i])
        }

        val result = nums.copyOf()

        for (g in groups.indices) {
            indices[g].sort()

            for (i in groups[g].indices) {
                result[indices[g][i]] = groups[g][i]
            }
        }

        return result
    }
}