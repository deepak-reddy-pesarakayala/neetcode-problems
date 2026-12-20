var Solution = function() {};

Solution.prototype.cherryPickup = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    let dp = Array.from({ length: n }, () =>
        new Array(n).fill(-Infinity)
    );

    dp[0][n - 1] = grid[0][0] + grid[0][n - 1];

    for (let row = 1; row < m; row++) {
        const next = Array.from({ length: n }, () =>
            new Array(n).fill(-Infinity)
        );

        for (let c1 = 0; c1 < n; c1++) {
            for (let c2 = 0; c2 < n; c2++) {
                let best = -Infinity;

                for (let d1 = -1; d1 <= 1; d1++) {
                    for (let d2 = -1; d2 <= 1; d2++) {
                        const p1 = c1 + d1;
                        const p2 = c2 + d2;

                        if (
                            p1 >= 0 && p1 < n &&
                            p2 >= 0 && p2 < n
                        ) {
                            best = Math.max(best, dp[p1][p2]);
                        }
                    }
                }

                if (best === -Infinity) continue;

                const cherries = c1 === c2
                    ? grid[row][c1]
                    : grid[row][c1] + grid[row][c2];

                next[c1][c2] = best + cherries;
            }
        }

        dp = next;
    }

    let result = 0;

    for (let c1 = 0; c1 < n; c1++) {
        for (let c2 = 0; c2 < n; c2++) {
            result = Math.max(result, dp[c1][c2]);
        }
    }

    return result;
};
