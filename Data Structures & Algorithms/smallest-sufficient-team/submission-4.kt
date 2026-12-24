class Solution {
    fun smallestSufficientTeam(
        req_skills: Array<String>,
        people: List<List<String>>
    ): IntArray {
        val n = req_skills.size
        val m = people.size
        val skillMap = HashMap<String, Int>()

        for (i in req_skills.indices) {
            skillMap[req_skills[i]] = i
        }

        val fullMask = (1 shl n) - 1
        val dp = arrayOfNulls<List<Int>>(1 shl n)
        dp[0] = emptyList()

        for (i in 0 until m) {
            var personMask = 0

            for (skill in people[i]) {
                personMask = personMask or (1 shl skillMap[skill]!!)
            }

            if (personMask == 0) continue

            for (mask in 0..fullMask) {
                val team = dp[mask] ?: continue
                val newMask = mask or personMask

                if (newMask != mask) {
                    val current = dp[newMask]

                    if (current == null || team.size + 1 < current.size) {
                        dp[newMask] = team + i
                    }
                }
            }
        }

        return dp[fullMask]!!.toIntArray()
    }
}