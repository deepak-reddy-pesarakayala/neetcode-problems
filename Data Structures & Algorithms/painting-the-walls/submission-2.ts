class Solution {
    paintWalls(cost: number[], time: number[]): number {
        const n = cost.length;
        const dp = new Array(n + 1).fill(Infinity);
        dp[0] = 0;

        for (let i = 0; i < n; i++) {
            for (let j = n; j >= 1; j--) {
                dp[j] = Math.min(
                    dp[j],
                    dp[Math.max(0, j - time[i] - 1)] + cost[i]
                );
            }
        }

        return dp[n];
    }
}