class Solution {
    fun minimumDiameterAfterMerge(
        edges1: Array<IntArray>,
        edges2: Array<IntArray>
    ): Int {
        fun diameter(edges: Array<IntArray>): Int {
            val n = edges.size + 1
            val graph = Array(n) { mutableListOf<Int>() }

            for (edge in edges) {
                graph[edge[0]].add(edge[1])
                graph[edge[1]].add(edge[0])
            }

            fun bfs(start: Int): Pair<Int, Int> {
                val dist = IntArray(n) { -1 }
                val queue = ArrayDeque<Int>()
                queue.addLast(start)
                dist[start] = 0

                var farthest = start

                while (queue.isNotEmpty()) {
                    val u = queue.removeFirst()

                    if (dist[u] > dist[farthest]) {
                        farthest = u
                    }

                    for (v in graph[u]) {
                        if (dist[v] == -1) {
                            dist[v] = dist[u] + 1
                            queue.addLast(v)
                        }
                    }
                }

                return Pair(farthest, dist[farthest])
            }

            val endpoint = bfs(0).first
            return bfs(endpoint).second
        }

        val d1 = diameter(edges1)
        val d2 = diameter(edges2)

        val mergedDiameter = (d1 + 1) / 2 + (d2 + 1) / 2 + 1

        return maxOf(d1, d2, mergedDiameter)
    }
}