class Solution {
    minFallingPathSum(grid: number[][]): number {
        const n = grid.length;

        let dp = [...grid[0]];

        for (let i = 1; i < n; i++) {
            let min1 = Infinity;
            let min2 = Infinity;
            let minIndex = -1;

            for (let j = 0; j < n; j++) {
                if (dp[j] < min1) {
                    min2 = min1;
                    min1 = dp[j];
                    minIndex = j;
                } else if (dp[j] < min2) {
                    min2 = dp[j];
                }
            }

            const next = new Array(n);

            for (let j = 0; j < n; j++) {
                next[j] = grid[i][j] +
                    (j === minIndex ? min2 : min1);
            }

            dp = next;
        }

        return Math.min(...dp);
    }
}