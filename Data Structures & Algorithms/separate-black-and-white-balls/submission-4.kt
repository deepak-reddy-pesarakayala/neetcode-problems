class Solution {
    fun minimumSteps(s: String): Long {
        var ones = 0L
        var swaps = 0L

        for (ch in s) {
            if (ch == '1') {
                ones++
            } else {
                swaps += ones
            }
        }

        return swaps
    }
}