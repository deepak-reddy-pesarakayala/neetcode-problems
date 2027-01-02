class Solution {
    fun minDeletions(s: String): Int {
        val freq = IntArray(26)

        for (ch in s) {
            freq[ch - 'a']++
        }

        freq.sortDescending()

        var used = HashSet<Int>()
        var deletions = 0

        for (count in freq) {
            var current = count

            while (current > 0 && current in used) {
                current--
                deletions++
            }

            if (current > 0) {
                used.add(current)
            }
        }

        return deletions
    }
}