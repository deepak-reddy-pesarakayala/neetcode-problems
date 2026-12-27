class Solution {
    fun minimumLength(s: String): Int {
        val freq = IntArray(26)

        for (ch in s) {
            freq[ch - 'a']++
        }

        var result = 0

        for (count in freq) {
            if (count == 0) continue

            result += if (count % 2 == 0) 2 else 1
        }

        return result
    }
}