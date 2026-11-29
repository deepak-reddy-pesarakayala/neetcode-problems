class Solution {
    findCriticalAndPseudoCriticalEdges(n: number, edges: number[][]): number[][] {
        const sorted = edges.map((e, i) => [e[0], e[1], e[2], i]).sort((a, b) => a[2] - b[2]);

        const build = (skip: number, force: number): number => {
            const parent = Array.from({ length: n }, (_, i) => i);

            const find = (x: number): number => {
                while (parent[x] !== x) {
                    parent[x] = parent[parent[x]];
                    x = parent[x];
                }
                return x;
            };

            let cost = 0;
            let count = 0;

            if (force !== -1) {
                const [u, v, w] = edges[force];
                const pu = find(u), pv = find(v);
                if (pu !== pv) {
                    parent[pu] = pv;
                    cost += w;
                    count++;
                }
            }

            for (const [u, v, w, idx] of sorted) {
                if (idx === skip || idx === force) continue;

                const pu = find(u), pv = find(v);
                if (pu !== pv) {
                    parent[pu] = pv;
                    cost += w;
                    count++;
                }
            }

            return count === n - 1 ? cost : Infinity;
        };

        const mst = build(-1, -1);
        const critical: number[] = [];
        const pseudo: number[] = [];

        for (let i = 0; i < edges.length; i++) {
            if (build(i, -1) > mst) {
                critical.push(i);
            } else if (build(-1, i) === mst) {
                pseudo.push(i);
            }
        }

        return [critical, pseudo];
    }
}