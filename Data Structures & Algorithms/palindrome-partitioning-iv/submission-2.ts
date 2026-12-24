class Solution {
    checkPartitioning(s: string): boolean {
        const n = s.length;

        const dp = Array.from(
            { length: n },
            () => new Array(n).fill(false)
        );

        for (let i = n - 1; i >= 0; i--) {
            for (let j = i; j < n; j++) {
                dp[i][j] =
                    s[i] === s[j] &&
                    (j - i <= 2 || dp[i + 1][j - 1]);
            }
        }

        for (let i = 0; i < n - 2; i++) {
            if (!dp[0][i]) continue;

            for (let j = i + 1; j < n - 1; j++) {
                if (dp[i + 1][j] && dp[j + 1][n - 1]) {
                    return true;
                }
            }
        }

        return false;
    }
}