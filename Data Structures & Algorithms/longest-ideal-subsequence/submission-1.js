var Solution = function() {};

Solution.prototype.longestIdealString = function(s, k) {
    const dp = new Array(26).fill(0);

    for (const ch of s) {
        const index = ch.charCodeAt(0) - 97;
        let best = 0;

        for (let j = Math.max(0, index - k); j <= Math.min(25, index + k); j++) {
            best = Math.max(best, dp[j]);
        }

        dp[index] = best + 1;
    }

    return Math.max(...dp);
};
