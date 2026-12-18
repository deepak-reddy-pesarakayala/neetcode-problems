class Solution {
    numWays(steps: number, arrLen: number): number {
        const MOD = 1000000007;
        const maxPos = Math.min(arrLen - 1, Math.floor(steps / 2));
        let dp = new Array(maxPos + 1).fill(0);

        dp[0] = 1;

        for (let s = 1; s <= steps; s++) {
            const next = new Array(maxPos + 1).fill(0);

            for (let i = 0; i <= maxPos; i++) {
                next[i] = dp[i];

                if (i > 0) {
                    next[i] = (next[i] + dp[i - 1]) % MOD;
                }

                if (i < maxPos) {
                    next[i] = (next[i] + dp[i + 1]) % MOD;
                }
            }

            dp = next;
        }

        return dp[0];
    }
}