class Solution {
    fun secondMinimum(
        n: Int,
        edges: Array<IntArray>,
        time: Int,
        change: Int
    ): Int {
        val graph = Array(n + 1) { mutableListOf<Int>() }

        for (edge in edges) {
            graph[edge[0]].add(edge[1])
            graph[edge[1]].add(edge[0])
        }

        val first = IntArray(n + 1) { Int.MAX_VALUE }
        val second = IntArray(n + 1) { Int.MAX_VALUE }

        val queue = ArrayDeque<Pair<Int, Int>>()
        queue.addLast(1 to 0)
        first[1] = 0

        while (queue.isNotEmpty()) {
            val (u, dist) = queue.removeFirst()

            for (v in graph[u]) {
                val nextDist = dist + 1

                if (nextDist < first[v]) {
                    second[v] = first[v]
                    first[v] = nextDist
                    queue.addLast(v to nextDist)
                } else if (nextDist > first[v] && nextDist < second[v]) {
                    second[v] = nextDist
                    queue.addLast(v to nextDist)
                }
            }
        }

        var currentTime = 0

        repeat(second[n]) {
            val cycle = currentTime / change

            if (cycle % 2 == 1) {
                currentTime = (cycle + 1) * change
            }

            currentTime += time
        }

        return currentTime
    }
}