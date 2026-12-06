var Solution = function() {};

Solution.prototype.knightDialer = function(n) {
    const MOD = 1000000007;
    const moves = [
        [4, 6],
        [6, 8],
        [7, 9],
        [4, 8],
        [3, 9, 0],
        [],
        [1, 7, 0],
        [2, 6],
        [1, 3],
        [2, 4]
    ];

    let dp = Array(10).fill(1);

    for (let i = 2; i <= n; i++) {
        const next = Array(10).fill(0);

        for (let digit = 0; digit < 10; digit++) {
            for (const nextDigit of moves[digit]) {
                next[nextDigit] = (next[nextDigit] + dp[digit]) % MOD;
            }
        }

        dp = next;
    }

    return dp.reduce((sum, count) => (sum + count) % MOD, 0);
};