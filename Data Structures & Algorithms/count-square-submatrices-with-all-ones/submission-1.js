var Solution = function() {};

Solution.prototype.countSquares = function(matrix) {
    const m = matrix.length;
    const n = matrix[0].length;

    const dp = Array.from({ length: m }, () => new Array(n).fill(0));
    let result = 0;

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (matrix[i][j] === 1) {
                if (i === 0 || j === 0) {
                    dp[i][j] = 1;
                } else {
                    dp[i][j] = 1 + Math.min(
                        dp[i - 1][j],
                        dp[i][j - 1],
                        dp[i - 1][j - 1]
                    );
                }

                result += dp[i][j];
            }
        }
    }

    return result;
};