var Solution = function() {};

Solution.prototype.bestTeamScore = function(scores, ages) {
    const players = scores.map((score, i) => [ages[i], score]);

    players.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

    const n = players.length;
    const dp = Array(n).fill(0);
    let result = 0;

    for (let i = 0; i < n; i++) {
        dp[i] = players[i][1];

        for (let j = 0; j < i; j++) {
            if (players[j][1] <= players[i][1]) {
                dp[i] = Math.max(dp[i], dp[j] + players[i][1]);
            }
        }

        result = Math.max(result, dp[i]);
    }

    return result;
};