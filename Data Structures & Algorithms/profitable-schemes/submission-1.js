var Solution = function() {};

Solution.prototype.profitableSchemes = function(n, minProfit, group, profit) {
    const MOD = 1000000007;

    const dp = Array.from(
        { length: n + 1 },
        () => new Array(minProfit + 1).fill(0)
    );

    dp[0][0] = 1;

    for (let i = 0; i < group.length; i++) {
        const members = group[i];
        const earnings = profit[i];

        for (let j = n; j >= members; j--) {
            for (let p = minProfit; p >= 0; p--) {
                const newProfit = Math.min(minProfit, p + earnings);

                dp[j][newProfit] = (
                    dp[j][newProfit] + dp[j - members][p]
                ) % MOD;
            }
        }
    }

    let result = 0;

    for (let j = 0; j <= n; j++) {
        result = (result + dp[j][minProfit]) % MOD;
    }

    return result;
};
