var Solution = function() {};

Solution.prototype.maxSumAfterPartitioning = function(arr, k) {
    const n = arr.length;
    const dp = Array(n + 1).fill(0);

    for (let i = 1; i <= n; i++) {
        let maxVal = 0;

        for (let len = 1; len <= k && len <= i; len++) {
            maxVal = Math.max(maxVal, arr[i - len]);

            const sum = dp[i - len] + maxVal * len;
            dp[i] = Math.max(dp[i], sum);
        }
    }

    return dp[n];
};