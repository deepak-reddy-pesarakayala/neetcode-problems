class Solution {
    connectTwoGroups(cost) {
        const m = cost.length;
        const n = cost[0].length;
        const size = 1 << n;
        const INF = Infinity;

        const minCost = new Array(n).fill(INF);

        for (let j = 0; j < n; j++) {
            for (let i = 0; i < m; i++) {
                minCost[j] = Math.min(minCost[j], cost[i][j]);
            }
        }

        let dp = new Array(size).fill(INF);
        dp[0] = 0;

        for (let i = 0; i < m; i++) {
            const next = new Array(size).fill(INF);

            for (let mask = 0; mask < size; mask++) {
                if (dp[mask] === INF) continue;

                for (let j = 0; j < n; j++) {
                    const newMask = mask | (1 << j);

                    next[newMask] = Math.min(
                        next[newMask],
                        dp[mask] + cost[i][j]
                    );
                }
            }

            dp = next;
        }

        let answer = INF;

        for (let mask = 0; mask < size; mask++) {
            if (dp[mask] === INF) continue;

            let total = dp[mask];

            for (let j = 0; j < n; j++) {
                if ((mask & (1 << j)) === 0) {
                    total += minCost[j];
                }
            }

            answer = Math.min(answer, total);
        }

        return answer;
    }
}
