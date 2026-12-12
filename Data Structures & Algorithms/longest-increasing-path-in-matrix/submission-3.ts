class Solution {
    longestIncreasingPath(matrix: number[][]): number {
        const m = matrix.length;
        const n = matrix[0].length;
        const indegree = Array.from({ length: m }, () => new Array(n).fill(0));
        const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        const queue: number[][] = [];

        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                for (const [dx, dy] of dirs) {
                    const x = i + dx;
                    const y = j + dy;

                    if (x >= 0 && x < m && y >= 0 && y < n &&
                        matrix[x][y] < matrix[i][j]) {
                        indegree[i][j]++;
                    }
                }

                if (indegree[i][j] === 0) {
                    queue.push([i, j]);
                }
            }
        }

        let length = 0;
        let front = 0;

        while (front < queue.length) {
            const size = queue.length - front;
            length++;

            for (let k = 0; k < size; k++) {
                const [i, j] = queue[front++];

                for (const [dx, dy] of dirs) {
                    const x = i + dx;
                    const y = j + dy;

                    if (x >= 0 && x < m && y >= 0 && y < n &&
                        matrix[x][y] > matrix[i][j]) {
                        indegree[x][y]--;

                        if (indegree[x][y] === 0) {
                            queue.push([x, y]);
                        }
                    }
                }
            }
        }

        return length;
    }
}
