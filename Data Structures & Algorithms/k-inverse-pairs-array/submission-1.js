var Solution = function() {};

Solution.prototype.kInversePairs = function(n, k) {
    const MOD = 1000000007;

    if (k > (n * (n - 1)) / 2) return 0;

    let dp = new Array(k + 1).fill(0);
    dp[0] = 1;

    for (let i = 1; i <= n; i++) {
        const next = new Array(k + 1).fill(0);
        let sum = 0;

        for (let j = 0; j <= k; j++) {
            sum += dp[j];

            if (j >= i) {
                sum -= dp[j - i];
            }

            sum = (sum + MOD) % MOD;
            next[j] = sum;
        }

        dp = next;
    }

    return dp[k];
};

