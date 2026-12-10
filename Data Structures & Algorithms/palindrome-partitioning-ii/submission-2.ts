class Solution {
    minCut(s: string): number {
        const n = s.length;
        const palindrome = Array.from({ length: n }, () => new Array(n).fill(false));
        const dp = new Array(n + 1).fill(0);

        for (let i = n - 1; i >= 0; i--) {
            for (let j = i; j < n; j++) {
                if (s[i] === s[j] && (j - i <= 2 || palindrome[i + 1][j - 1])) {
                    palindrome[i][j] = true;
                }
            }
        }

        dp[n] = -1;

        for (let i = n - 1; i >= 0; i--) {
            dp[i] = n;

            for (let j = i; j < n; j++) {
                if (palindrome[i][j]) {
                    dp[i] = Math.min(dp[i], 1 + dp[j + 1]);
                }
            }
        }

        return dp[0];
    }
}
