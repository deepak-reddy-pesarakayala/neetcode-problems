class Solution {
    fun canBeValid(s: String, locked: String): Boolean {
        val n = s.length

        if (n % 2 != 0) return false

        var balance = 0

        for (i in 0 until n) {
            if (locked[i] == '0' || s[i] == '(') {
                balance++
            } else {
                balance--
            }

            if (balance < 0) return false
        }

        balance = 0

        for (i in n - 1 downTo 0) {
            if (locked[i] == '0' || s[i] == ')') {
                balance++
            } else {
                balance--
            }

            if (balance < 0) return false
        }

        return true
    }
}