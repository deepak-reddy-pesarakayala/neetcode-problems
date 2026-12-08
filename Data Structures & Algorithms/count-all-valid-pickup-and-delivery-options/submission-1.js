var Solution = function() {};

Solution.prototype.countOrders = function(n) {
    const MOD = 1000000007;
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result = (result * i * (2 * i - 1)) % MOD;
    }

    return result;
};