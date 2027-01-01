class Solution {
    fun eliminateMaximum(dist: IntArray, speed: IntArray): Int {
        val n = dist.size
        val arrival = IntArray(n)

        for (i in 0 until n) {
            arrival[i] = (dist[i] - 1) / speed[i] + 1
        }

        arrival.sort()

        for (i in 0 until n) {
            if (arrival[i] <= i) {
                return i
            }
        }

        return n
    }
}