class Solution {
    buildMatrix(k: number, rowConditions: number[][], colConditions: number[][]): number[][] {
        const topoSort = (conditions: number[][]): number[] => {
            const graph: number[][] = Array.from({ length: k + 1 }, () => []);
            const indegree = Array(k + 1).fill(0);

            for (const [u, v] of conditions) {
                graph[u].push(v);
                indegree[v]++;
            }

            const queue: number[] = [];

            for (let i = 1; i <= k; i++) {
                if (indegree[i] === 0) queue.push(i);
            }

            const order: number[] = [];
            let head = 0;

            while (head < queue.length) {
                const node = queue[head++];
                order.push(node);

                for (const next of graph[node]) {
                    indegree[next]--;

                    if (indegree[next] === 0) {
                        queue.push(next);
                    }
                }
            }

            return order.length === k ? order : [];
        };

        const rowOrder = topoSort(rowConditions);
        const colOrder = topoSort(colConditions);

        if (rowOrder.length === 0 || colOrder.length === 0) {
            return [];
        }

        const rowPos = Array(k + 1).fill(0);
        const colPos = Array(k + 1).fill(0);

        for (let i = 0; i < k; i++) {
            rowPos[rowOrder[i]] = i;
            colPos[colOrder[i]] = i;
        }

        const matrix: number[][] = Array.from(
            { length: k },
            () => Array(k).fill(0)
        );

        for (let num = 1; num <= k; num++) {
            matrix[rowPos[num]][colPos[num]] = num;
        }

        return matrix;
    }
}