var Solution = function() {};

Solution.prototype.findPaths = function(m, n, maxMove, startRow, startColumn) {
    const MOD = 1000000007;
    let dp = Array.from({ length: m }, () => new Array(n).fill(0));
    dp[startRow][startColumn] = 1;

    let result = 0;
    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];

    for (let move = 1; move <= maxMove; move++) {
        const next = Array.from({ length: m }, () => new Array(n).fill(0));

        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (dp[i][j] === 0) continue;

                for (const [dx, dy] of directions) {
                    const x = i + dx;
                    const y = j + dy;

                    if (x < 0 || x >= m || y < 0 || y >= n) {
                        result = (result + dp[i][j]) % MOD;
                    } else {
                        next[x][y] = (next[x][y] + dp[i][j]) % MOD;
                    }
                }
            }
        }

        dp = next;
    }

    return result;
};