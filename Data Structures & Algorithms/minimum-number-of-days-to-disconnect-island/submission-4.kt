class Solution {
    fun minDays(grid: Array<IntArray>): Int {
        val m = grid.size
        val n = grid[0].size
        val dirs = intArrayOf(-1, 0, 1, 0, -1)

        fun countIslands(): Int {
            val visited = Array(m) { BooleanArray(n) }
            var count = 0

            for (r in 0 until m) {
                for (c in 0 until n) {
                    if (grid[r][c] == 1 && !visited[r][c]) {
                        count++
                        val stack = ArrayDeque<Int>()
                        stack.addLast(r * n + c)
                        visited[r][c] = true

                        while (stack.isNotEmpty()) {
                            val pos = stack.removeLast()
                            val x = pos / n
                            val y = pos % n

                            for (d in 0 until 4) {
                                val nx = x + dirs[d]
                                val ny = y + dirs[d + 1]

                                if (nx in 0 until m && ny in 0 until n &&
                                    grid[nx][ny] == 1 && !visited[nx][ny]
                                ) {
                                    visited[nx][ny] = true
                                    stack.addLast(nx * n + ny)
                                }
                            }
                        }
                    }
                }
            }

            return count
        }

        if (countIslands() != 1) return 0

        for (r in 0 until m) {
            for (c in 0 until n) {
                if (grid[r][c] == 1) {
                    grid[r][c] = 0

                    if (countIslands() != 1) {
                        return 1
                    }

                    grid[r][c] = 1
                }
            }
        }

        return 2
    }
}