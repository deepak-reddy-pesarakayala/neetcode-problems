class Solution {
    magnificentSets(n: number, edges: number[][]): number {
        const graph: number[][] = Array.from({ length: n + 1 }, () => []);

        for (const [u, v] of edges) {
            graph[u].push(v);
            graph[v].push(u);
        }

        const visited = Array(n + 1).fill(false);
        const components: number[][] = [];

        for (let i = 1; i <= n; i++) {
            if (visited[i]) continue;

            const component: number[] = [];
            const queue = [i];
            visited[i] = true;
            let head = 0;

            while (head < queue.length) {
                const node = queue[head++];
                component.push(node);

                for (const next of graph[node]) {
                    if (!visited[next]) {
                        visited[next] = true;
                        queue.push(next);
                    }
                }
            }

            components.push(component);
        }

        let answer = 0;

        for (const component of components) {
            const color = new Map<number, number>();
            const checkQueue = [component[0]];
            color.set(component[0], 0);

            let head = 0;

            while (head < checkQueue.length) {
                const node = checkQueue[head++];

                for (const next of graph[node]) {
                    if (!color.has(next)) {
                        color.set(next, 1 - color.get(node)!);
                        checkQueue.push(next);
                    } else if (color.get(next) === color.get(node)) {
                        return -1;
                    }
                }
            }

            let maxGroups = 0;

            for (const start of component) {
                const dist = Array(n + 1).fill(-1);
                const queue = [start];
                dist[start] = 0;
                head = 0;
                let maxDist = 0;

                while (head < queue.length) {
                    const node = queue[head++];

                    for (const next of graph[node]) {
                        if (dist[next] === -1) {
                            dist[next] = dist[node] + 1;
                            maxDist = Math.max(maxDist, dist[next]);
                            queue.push(next);
                        }
                    }
                }

                maxGroups = Math.max(maxGroups, maxDist + 1);
            }

            answer += maxGroups;
        }

        return answer;
    }
}