class Solution {
    calculateMinimumHP(dungeon: number[][]): number {
        const m = dungeon.length;
        const n = dungeon[0].length;

        const dp = Array.from(
            { length: m + 1 },
            () => new Array(n + 1).fill(Infinity)
        );

        dp[m][n - 1] = 1;
        dp[m - 1][n] = 1;

        for (let i = m - 1; i >= 0; i--) {
            for (let j = n - 1; j >= 0; j--) {
                const needed = Math.min(
                    dp[i + 1][j],
                    dp[i][j + 1]
                ) - dungeon[i][j];

                dp[i][j] = Math.max(1, needed);
            }
        }

        return dp[0][0];
    }
}