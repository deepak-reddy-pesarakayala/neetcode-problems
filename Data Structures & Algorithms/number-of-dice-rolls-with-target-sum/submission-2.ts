class Solution {
    numRollsToTarget(n: number, k: number, target: number): number {
        const mod = 1000000007;

        if (target < n || target > n * k) return 0;

        let dp = new Array(target + 1).fill(0);
        dp[0] = 1;

        for (let dice = 1; dice <= n; dice++) {
            const next = new Array(target + 1).fill(0);

            for (let sum = 1; sum <= target; sum++) {
                for (let face = 1; face <= k && face <= sum; face++) {
                    next[sum] = (next[sum] + dp[sum - face]) % mod;
                }
            }

            dp = next;
        }

        return dp[target];
    }
}
