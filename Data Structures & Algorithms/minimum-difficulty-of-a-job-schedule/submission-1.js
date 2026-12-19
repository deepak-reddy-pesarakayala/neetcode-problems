var Solution = function() {};

Solution.prototype.minDifficulty = function(jobDifficulty, d) {
    const n = jobDifficulty.length;

    if (n < d) return -1;

    let dp = new Array(n + 1).fill(Infinity);
    dp[0] = 0;

    for (let day = 1; day <= d; day++) {
        const next = new Array(n + 1).fill(Infinity);

        for (let i = day; i <= n; i++) {
            let maxDifficulty = 0;

            for (let j = i - 1; j >= day - 1; j--) {
                maxDifficulty = Math.max(maxDifficulty, jobDifficulty[j]);

                next[i] = Math.min(
                    next[i],
                    dp[j] + maxDifficulty
                );
            }
        }

        dp = next;
    }

    return dp[n];
};
