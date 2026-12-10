var Solution = function() {};

Solution.prototype.maxPalindromes = function(s, k) {
    const n = s.length;
    const dp = Array(n + 1).fill(0);

    const isPalindrome = Array.from(
        { length: n },
        () => Array(n).fill(false)
    );

    for (let i = n - 1; i >= 0; i--) {
        for (let j = i; j < n; j++) {
            if (s[i] === s[j] &&
                (j - i <= 2 || isPalindrome[i + 1][j - 1])) {
                isPalindrome[i][j] = true;
            }
        }
    }

    for (let i = 1; i <= n; i++) {
        dp[i] = dp[i - 1];

        for (let len = k; len <= k + 1; len++) {
            const start = i - len;

            if (start >= 0 && isPalindrome[start][i - 1]) {
                dp[i] = Math.max(dp[i], dp[start] + 1);
            }
        }
    }

    return dp[n];
};
