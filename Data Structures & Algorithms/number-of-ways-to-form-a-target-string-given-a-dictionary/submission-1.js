
var Solution = function() {};

Solution.prototype.numWays = function(words, target) {
    const MOD = 1000000007;
    const cols = words[0].length;
    const m = target.length;

    const freq = Array.from(
        { length: cols },
        () => new Array(26).fill(0)
    );

    for (const word of words) {
        for (let j = 0; j < cols; j++) {
            freq[j][word.charCodeAt(j) - 97]++;
        }
    }

    const dp = new Array(m + 1).fill(0);
    dp[0] = 1;

    for (let j = 0; j < cols; j++) {
        for (let i = m - 1; i >= 0; i--) {
            const count = freq[j][target.charCodeAt(i) - 97];

            dp[i + 1] = (dp[i + 1] + dp[i] * count) % MOD;
        }
    }

    return dp[m];
};


