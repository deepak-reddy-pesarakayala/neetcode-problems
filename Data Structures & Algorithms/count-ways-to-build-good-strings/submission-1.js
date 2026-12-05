var Solution = function() {};

Solution.prototype.countGoodStrings = function(low, high, zero, one) {
    const MOD = 1000000007;
    const dp = Array(high + 1).fill(0);

    dp[0] = 1;
    let result = 0;

    for (let i = 1; i <= high; i++) {
        if (i >= zero) {
            dp[i] = (dp[i] + dp[i - zero]) % MOD;
        }

        if (i >= one) {
            dp[i] = (dp[i] + dp[i - one]) % MOD;
        }

        if (i >= low) {
            result = (result + dp[i]) % MOD;
        }
    }

    return result;
};