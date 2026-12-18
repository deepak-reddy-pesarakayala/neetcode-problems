var Solution = function() {};

Solution.prototype.getLengthOfOptimalCompression = function(s, k) {
    const n = s.length;
    const dp = Array.from(
        { length: n + 1 },
        () => new Array(k + 1).fill(Infinity)
    );

    dp[n].fill(0);

    for (let i = n - 1; i >= 0; i--) {
        for (let deletions = 0; deletions <= k; deletions++) {
            if (deletions > 0) {
                dp[i][deletions] = dp[i + 1][deletions - 1];
            }

            let same = 0;
            let removed = 0;

            for (let j = i; j < n; j++) {
                if (s[j] === s[i]) {
                    same++;
                } else {
                    removed++;
                }

                if (removed > deletions) break;

                const length = 1 + (same >= 100 ? 3 :
                    same >= 10 ? 2 :
                    same >= 2 ? 1 : 0);

                dp[i][deletions] = Math.min(
                    dp[i][deletions],
                    length + dp[j + 1][deletions - removed]
                );
            }
        }
    }

    return dp[0][k];
};
