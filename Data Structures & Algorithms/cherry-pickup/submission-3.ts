class Solution {
    cherryPickup(grid: number[][]): number {
        const n = grid.length;
        const dp = Array.from(
            { length: n },
            () => new Array(n).fill(-Infinity)
        );

        dp[0][0] = grid[0][0];

        for (let k = 1; k <= 2 * n - 2; k++) {
            const next = Array.from(
                { length: n },
                () => new Array(n).fill(-Infinity)
            );

            for (let r1 = Math.max(0, k - n + 1); r1 <= Math.min(n - 1, k); r1++) {
                const c1 = k - r1;

                if (grid[r1][c1] === -1) continue;

                for (let r2 = Math.max(0, k - n + 1); r2 <= Math.min(n - 1, k); r2++) {
                    const c2 = k - r2;

                    if (grid[r2][c2] === -1) continue;

                    let best = dp[r1][r2];

                    if (r1 > 0) best = Math.max(best, dp[r1 - 1][r2]);
                    if (r2 > 0) best = Math.max(best, dp[r1][r2 - 1]);
                    if (r1 > 0 && r2 > 0) {
                        best = Math.max(best, dp[r1 - 1][r2 - 1]);
                    }

                    if (best === -Infinity) continue;

                    let cherries = grid[r1][c1];

                    if (r1 !== r2) {
                        cherries += grid[r2][c2];
                    }

                    next[r1][r2] = best + cherries;
                }
            }

            for (let i = 0; i < n; i++) {
                dp[i] = next[i];
            }
        }

        return Math.max(0, dp[n - 1][n - 1]);
    }
}
