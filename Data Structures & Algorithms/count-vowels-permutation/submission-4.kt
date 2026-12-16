class Solution {
    fun countVowelPermutation(n: Int): Int {
        val mod = 1_000_000_007L

        var a = 1L
        var e = 1L
        var i = 1L
        var o = 1L
        var u = 1L

        for (x in 2..n) {
            val na = (e + i + u) % mod
            val ne = (a + i) % mod
            val ni = (e + o) % mod
            val no = i
            val nu = (i + o) % mod

            a = na
            e = ne
            i = ni
            o = no
            u = nu
        }

        return ((a + e + i + o + u) % mod).toInt()
    }
}