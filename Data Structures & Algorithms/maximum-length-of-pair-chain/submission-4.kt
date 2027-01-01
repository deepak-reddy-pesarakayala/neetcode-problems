class Solution {
    fun findLongestChain(pairs: Array<IntArray>): Int {
        pairs.sortBy { it[1] }

        var count = 0
        var lastEnd = Int.MIN_VALUE

        for (pair in pairs) {
            if (pair[0] > lastEnd) {
                count++
                lastEnd = pair[1]
            }
        }

        return count
    }
}