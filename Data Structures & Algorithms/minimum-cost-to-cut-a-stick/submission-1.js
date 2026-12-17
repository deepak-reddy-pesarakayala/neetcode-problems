var Solution = function() {};

Solution.prototype.minCost = function(n, cuts) {
    cuts.sort((a, b) => a - b);

    const points = [0, ...cuts, n];
    const m = points.length;

    const dp = Array.from(
        { length: m },
        () => new Array(m).fill(0)
    );

    for (let len = 2; len < m; len++) {
        for (let i = 0; i + len < m; i++) {
            const j = i + len;
            dp[i][j] = Infinity;

            for (let k = i + 1; k < j; k++) {
                dp[i][j] = Math.min(
                    dp[i][j],
                    points[j] - points[i] + dp[i][k] + dp[k][j]
                );
            }
        }
    }

    return dp[0][m - 1];
};
