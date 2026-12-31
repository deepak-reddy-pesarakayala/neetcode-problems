class Solution {
    fun minimumPushes(word: String): Int {
        val freq = IntArray(26)

        for (ch in word) {
            freq[ch - 'a']++
        }

        freq.sortDescending()

        var ans = 0

        for (i in freq.indices) {
            ans += freq[i] * (i / 8 + 1)
        }

        return ans
    }
}