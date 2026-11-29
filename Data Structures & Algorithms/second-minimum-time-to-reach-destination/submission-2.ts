class Solution {
    secondMinimum(n: number, edges: number[][], time: number, change: number): number {
        const graph: number[][] = Array.from({ length: n + 1 }, () => []);

        for (const [u, v] of edges) {
            graph[u].push(v);
            graph[v].push(u);
        }

        const first = Array(n + 1).fill(Infinity);
        const second = Array(n + 1).fill(Infinity);

        const queue: number[][] = [[1, 0]];
        first[1] = 0;

        let head = 0;

        while (head < queue.length) {
            const [node, dist] = queue[head++];

            for (const next of graph[node]) {
                const nd = dist + 1;

                if (nd < first[next]) {
                    second[next] = first[next];
                    first[next] = nd;
                    queue.push([next, nd]);
                } else if (nd > first[next] && nd < second[next]) {
                    second[next] = nd;
                    queue.push([next, nd]);
                }
            }
        }

        let currentTime = 0;

        for (let i = 0; i < second[n]; i++) {
            const cycle = Math.floor(currentTime / change);

            if (cycle % 2 === 1) {
                currentTime = (cycle + 1) * change;
            }

            currentTime += time;
        }

        return currentTime;
    }
}