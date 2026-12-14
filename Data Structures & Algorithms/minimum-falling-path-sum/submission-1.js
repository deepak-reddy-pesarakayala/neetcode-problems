var Solution = function() {};

Solution.prototype.minFallingPathSum = function(matrix) {
    const n = matrix.length;
    const dp = matrix[n - 1].slice();

    for (let i = n - 2; i >= 0; i--) {
        const current = new Array(n);

        for (let j = 0; j < n; j++) {
            let best = dp[j];

            if (j > 0) {
                best = Math.min(best, dp[j - 1]);
            }

            if (j < n - 1) {
                best = Math.min(best, dp[j + 1]);
            }

            current[j] = matrix[i][j] + best;
        }

        for (let j = 0; j < n; j++) {
            dp[j] = current[j];
        }
    }

    return Math.min(...dp);
};
