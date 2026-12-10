var Solution = function() {};

Solution.prototype.checkRecord = function(n) {
    const MOD = 1000000007;

    let dp = Array.from({ length: 2 }, () => Array(3).fill(0));
    dp[0][0] = 1;

    for (let i = 0; i < n; i++) {
        const next = Array.from({ length: 2 }, () => Array(3).fill(0));

        for (let a = 0; a <= 1; a++) {
            for (let l = 0; l <= 2; l++) {
                const val = dp[a][l];

                if (val === 0) continue;

                next[a][0] = (next[a][0] + val) % MOD;

                if (l < 2) {
                    next[a][l + 1] = (next[a][l + 1] + val) % MOD;
                }

                if (a === 0) {
                    next[1][0] = (next[1][0] + val) % MOD;
                }
            }
        }

        dp = next;
    }

    let result = 0;

    for (let a = 0; a <= 1; a++) {
        for (let l = 0; l <= 2; l++) {
            result = (result + dp[a][l]) % MOD;
        }
    }

    return result;
};
