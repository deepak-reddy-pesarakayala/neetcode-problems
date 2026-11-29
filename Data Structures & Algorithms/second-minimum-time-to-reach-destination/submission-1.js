class Solution {
    secondMinimum(n, edges, time, change) {
        const graph = Array.from({ length: n + 1 }, () => []);

        for (const [u, v] of edges) {
            graph[u].push(v);
            graph[v].push(u);
        }

        const dist1 = Array(n + 1).fill(Infinity);
        const dist2 = Array(n + 1).fill(Infinity);

        const queue = [[1, 0]];
        let head = 0;
        dist1[1] = 0;

        while (head < queue.length) {
            const [node, steps] = queue[head++];

            for (const next of graph[node]) {
                const newSteps = steps + 1;

                if (newSteps < dist1[next]) {
                    dist2[next] = dist1[next];
                    dist1[next] = newSteps;
                    queue.push([next, newSteps]);
                } else if (newSteps > dist1[next] && newSteps < dist2[next]) {
                    dist2[next] = newSteps;
                    queue.push([next, newSteps]);
                }
            }
        }

        let currentTime = 0;
        const steps = dist2[n];

        for (let i = 0; i < steps; i++) {
            if (Math.floor(currentTime / change) % 2 === 1) {
                currentTime = (Math.floor(currentTime / change) + 1) * change;
            }

            currentTime += time;
        }

        return currentTime;
    }
}