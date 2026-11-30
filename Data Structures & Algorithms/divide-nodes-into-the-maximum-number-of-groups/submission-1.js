class Solution {
    magnificentSets(n, edges) {
        const graph = Array.from({ length: n + 1 }, () => []);

        for (const [u, v] of edges) {
            graph[u].push(v);
            graph[v].push(u);
        }

        const visited = Array(n + 1).fill(false);
        let answer = 0;

        for (let i = 1; i <= n; i++) {
            if (visited[i]) continue;

            const component = [];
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

            let maxGroups = 0;

            for (const start of component) {
                const dist = Array(n + 1).fill(-1);
                const q = [start];
                dist[start] = 1;
                head = 0;
                let groups = 1;

                while (head < q.length) {
                    const node = q[head++];

                    for (const next of graph[node]) {
                        if (dist[next] === -1) {
                            dist[next] = dist[node] + 1;
                            groups = Math.max(groups, dist[next]);
                            q.push(next);
                        } else if (Math.abs(dist[next] - dist[node]) !== 1) {
                            return -1;
                        }
                    }
                }

                maxGroups = Math.max(maxGroups, groups);
            }

            answer += maxGroups;
        }

        return answer;
    }
}