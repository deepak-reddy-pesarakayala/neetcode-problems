var Solution = function() {};

Solution.prototype.numMusicPlaylists = function(n, goal, k) {
    const MOD = 1000000007;

    const dp = Array.from(
        { length: goal + 1 },
        () => new Array(n + 1).fill(0)
    );

    dp[0][0] = 1;

    for (let i = 1; i <= goal; i++) {
        for (let j = 1; j <= n; j++) {
            dp[i][j] = (
                dp[i - 1][j - 1] * (n - j + 1) +
                dp[i - 1][j] * Math.max(j - k, 0)
            ) % MOD;
        }
    }

    return dp[goal][n];
};

