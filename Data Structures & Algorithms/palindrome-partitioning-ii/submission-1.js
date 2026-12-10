var Solution = function() {};

Solution.prototype.minCut = function(s) {
    const n = s.length;
    const palindrome = Array.from({ length: n }, () => Array(n).fill(false));
    const dp = Array(n + 1).fill(0);

    for (let i = n - 1; i >= 0; i--) {
        dp[i] = n;

        for (let j = i; j < n; j++) {
            if (s[i] === s[j] && (j - i <= 2 || palindrome[i + 1][j - 1])) {
                palindrome[i][j] = true;
                dp[i] = Math.min(dp[i], 1 + dp[j + 1]);
            }
        }
    }

    return dp[0] - 1;
};