class Solution {
    fun numTeams(rating: IntArray): Int {
        val n = rating.size
        var count = 0

        for (j in 1 until n - 1) {
            var leftSmaller = 0
            var leftGreater = 0
            var rightSmaller = 0
            var rightGreater = 0

            for (i in 0 until j) {
                if (rating[i] < rating[j]) leftSmaller++
                else leftGreater++
            }

            for (k in j + 1 until n) {
                if (rating[k] < rating[j]) rightSmaller++
                else rightGreater++
            }

            count += leftSmaller * rightGreater
            count += leftGreater * rightSmaller
        }

        return count
    }
}
