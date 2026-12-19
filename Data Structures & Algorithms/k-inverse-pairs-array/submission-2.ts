class Solution {
    kInversePairs(n: number, k: number): number {
        const MOD = 1000000007;

        if (k > (n * (n - 1)) / 2) return 0;

        let dp = new Array(k + 1).fill(0);
        dp[0] = 1;

        for (let i = 1; i <= n; i++) {
            const next = new Array(k + 1).fill(0);
            let sum = 0;

            for (let j = 0; j <= k; j++) {
                sum = (sum + dp[j]) % MOD;

                if (j >= i) {
                    sum = (sum - dp[j - i] + MOD) % MOD;
                }

                next[j] = sum;
            }

            dp = next;
        }

        return dp[k];
    }
}
