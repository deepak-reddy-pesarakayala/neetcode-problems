class Solution {
    fun areAlmostEqual(s1: String, s2: String): Boolean {
        var i = -1
        var j = -1

        for (k in s1.indices) {
            if (s1[k] != s2[k]) {
                if (i == -1) {
                    i = k
                } else if (j == -1) {
                    j = k
                } else {
                    return false
                }
            }
        }

        if (i == -1) return true
        if (j == -1) return false

        return s1[i] == s2[j] && s1[j] == s2[i]
    }
}