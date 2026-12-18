
var Solution = function() {};

Solution.prototype.paintWalls = function(cost, time) {
    const n = cost.length;
    const dp = new Array(n + 1).fill(Infinity);

    dp[0] = 0;

    for (let i = 0; i < n; i++) {
        for (let j = n; j >= 1; j--) {
            const covered = Math.min(n, j + time[i]);

            dp[covered] = Math.min(
                dp[covered],
                dp[j - 1] + cost[i]
            );
        }
    }

    return dp[n];
};
