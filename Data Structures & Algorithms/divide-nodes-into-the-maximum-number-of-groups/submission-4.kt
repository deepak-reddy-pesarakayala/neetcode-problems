class Solution {
    fun magnificentSets(n: Int, edges: Array<IntArray>): Int {
        val graph = Array(n + 1) { mutableListOf<Int>() }

        for (edge in edges) {
            val u = edge[0]
            val v = edge[1]
            graph[u].add(v)
            graph[v].add(u)
        }

        val color = IntArray(n + 1)
        val components = mutableListOf<MutableList<Int>>()

        for (i in 1..n) {
            if (color[i] != 0) continue

            val component = mutableListOf<Int>()
            val queue = ArrayDeque<Int>()
            queue.addLast(i)
            color[i] = 1

            while (queue.isNotEmpty()) {
                val u = queue.removeFirst()
                component.add(u)

                for (v in graph[u]) {
                    if (color[v] == 0) {
                        color[v] = -color[u]
                        queue.addLast(v)
                    } else if (color[v] == color[u]) {
                        return -1
                    }
                }
            }

            components.add(component)
        }

        fun bfs(start: Int): Int {
            val dist = IntArray(n + 1) { -1 }
            val queue = ArrayDeque<Int>()
            queue.addLast(start)
            dist[start] = 1

            var maxGroups = 1

            while (queue.isNotEmpty()) {
                val u = queue.removeFirst()

                for (v in graph[u]) {
                    if (dist[v] == -1) {
                        dist[v] = dist[u] + 1
                        maxGroups = maxOf(maxGroups, dist[v])
                        queue.addLast(v)
                    }
                }
            }

            return maxGroups
        }

        var answer = 0

        for (component in components) {
            var maxGroups = 0

            for (node in component) {
                maxGroups = maxOf(maxGroups, bfs(node))
            }

            answer += maxGroups
        }

        return answer
    }
}