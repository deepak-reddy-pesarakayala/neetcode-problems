class Solution {
    minFallingPathSum(matrix: number[][]): number {
        const n = matrix.length;
        const dp = [...matrix[0]];

        for (let i = 1; i < n; i++) {
            const next = new Array(n).fill(0);

            for (let j = 0; j < n; j++) {
                let min = dp[j];

                if (j > 0) min = Math.min(min, dp[j - 1]);
                if (j < n - 1) min = Math.min(min, dp[j + 1]);

                next[j] = matrix[i][j] + min;
            }

            for (let j = 0; j < n; j++) {
                dp[j] = next[j];
            }
        }

        return Math.min(...dp);
    }
}
