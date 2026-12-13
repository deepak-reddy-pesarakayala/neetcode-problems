class Solution {
    numDistinct(s: string, t: string): number {
        const m = s.length;
        const n = t.length;

        const dp = new Array(n + 1).fill(0);
        dp[0] = 1;

        for (let i = 0; i < m; i++) {
            for (let j = n; j >= 1; j--) {
                if (s[i] === t[j - 1]) {
                    dp[j] += dp[j - 1];
                }
            }
        }

        return dp[n];
    }
}