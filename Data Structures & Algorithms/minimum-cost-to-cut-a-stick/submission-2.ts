class Solution {
    minCost(n: number, cuts: number[]): number {
        const arr = [0, ...cuts.sort((a, b) => a - b), n];
        const m = arr.length;

        const dp = Array.from({ length: m }, () => new Array(m).fill(0));

        for (let len = 2; len < m; len++) {
            for (let i = 0; i + len < m; i++) {
                const j = i + len;
                dp[i][j] = Infinity;

                for (let k = i + 1; k < j; k++) {
                    dp[i][j] = Math.min(
                        dp[i][j],
                        arr[j] - arr[i] + dp[i][k] + dp[k][j]
                    );
                }
            }
        }

        return dp[0][m - 1];
    }
}