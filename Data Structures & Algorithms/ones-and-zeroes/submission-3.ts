class Solution {
    findMaxForm(strs: string[], m: number, n: number): number {
        const dp = Array.from(
            { length: m + 1 },
            () => new Array(n + 1).fill(0)
        );

        for (const str of strs) {
            let zeros = 0;
            let ones = 0;

            for (const ch of str) {
                if (ch === "0") zeros++;
                else ones++;
            }

            for (let i = m; i >= zeros; i--) {
                for (let j = n; j >= ones; j--) {
                    dp[i][j] = Math.max(
                        dp[i][j],
                        1 + dp[i - zeros][j - ones]
                    );
                }
            }
        }

        return dp[m][n];
    }
}