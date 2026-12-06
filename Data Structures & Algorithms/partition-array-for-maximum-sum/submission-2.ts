class Solution {
    maxSumAfterPartitioning(arr: number[], k: number): number {
        const n = arr.length;
        const dp = new Array(n + 1).fill(0);

        for (let i = 1; i <= n; i++) {
            let maxVal = 0;

            for (let j = 1; j <= k && j <= i; j++) {
                maxVal = Math.max(maxVal, arr[i - j]);
                dp[i] = Math.max(dp[i], dp[i - j] + maxVal * j);
            }
        }

        return dp[n];
    }
}