class Solution {
    fun numberOfWays(corridor: String): Int {
        val mod = 1_000_000_007L
        var seats = 0
        var plants = 0
        var ans = 1L

        for (ch in corridor) {
            if (ch == 'S') {
                seats++

                if (seats > 2 && seats % 2 == 1) {
                    ans = (ans * (plants + 1)) % mod
                    plants = 0
                }
            } else if (seats >= 2 && seats % 2 == 0) {
                plants++
            }
        }

        return if (seats == 0 || seats % 2 != 0) 0 else ans.toInt()
    }
}