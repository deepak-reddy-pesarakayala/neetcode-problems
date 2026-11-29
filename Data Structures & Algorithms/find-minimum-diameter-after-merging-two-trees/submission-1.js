class Solution {
    minimumDiameterAfterMerge(edges1, edges2) {
        const getDiameter = (edges) => {
            const n = edges.length + 1;
            const graph = Array.from({ length: n }, () => []);

            for (const [u, v] of edges) {
                graph[u].push(v);
                graph[v].push(u);
            }

            const bfs = (start) => {
                const dist = Array(n).fill(-1);
                const queue = [start];
                dist[start] = 0;
                let head = 0;
                let farthest = start;

                while (head < queue.length) {
                    const node = queue[head++];

                    if (dist[node] > dist[farthest]) {
                        farthest = node;
                    }

                    for (const next of graph[node]) {
                        if (dist[next] === -1) {
                            dist[next] = dist[node] + 1;
                            queue.push(next);
                        }
                    }
                }

                return [farthest, dist[farthest]];
            };

            const [farthest] = bfs(0);
            return bfs(farthest)[1];
        };

        const d1 = getDiameter(edges1);
        const d2 = getDiameter(edges2);

        const mergedDiameter = Math.ceil(d1 / 2) + Math.ceil(d2 / 2) + 1;

        return Math.max(d1, d2, mergedDiameter);
    }
}