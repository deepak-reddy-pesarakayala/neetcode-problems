class Solution {
    fun canConstruct(s: String, k: Int): Boolean {
        if (s.length < k) return false

        val freq = IntArray(26)

        for (ch in s) {
            freq[ch - 'a']++
        }

        var odd = 0

        for (count in freq) {
            if (count % 2 != 0) {
                odd++
            }
        }

        return odd <= k
    }
}
