class Solution {
    minPathSum(grid: number[][]): number {
        const m = grid.length;
        const n = grid[0].length;
        const dp = new Array(n).fill(0);

        dp[0] = grid[0][0];

        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (i === 0 && j === 0) continue;

                if (i === 0) {
                    dp[j] = dp[j - 1] + grid[i][j];
                } else if (j === 0) {
                    dp[j] += grid[i][j];
                } else {
                    dp[j] = Math.min(dp[j], dp[j - 1]) + grid[i][j];
                }
            }
        }

        return dp[n - 1];
    }
}