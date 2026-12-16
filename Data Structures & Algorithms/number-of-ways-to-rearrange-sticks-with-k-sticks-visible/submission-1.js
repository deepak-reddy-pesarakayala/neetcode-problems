var Solution = function() {};

Solution.prototype.rearrangeSticks = function(n, k) {
    const MOD = 1000000007;
    const dp = new Array(k + 1).fill(0);

    dp[0] = 1;

    for (let i = 1; i <= n; i++) {
        for (let j = Math.min(i, k); j >= 1; j--) {
            dp[j] = (dp[j - 1] + (i - 1) * dp[j]) % MOD;
        }

        dp[0] = 0;
    }

    return dp[k];
};
