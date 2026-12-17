class Solution {
    numWays(words: string[], target: string): number {
        const mod = 1000000007;
        const m = words[0].length;
        const n = target.length;

        if (n > m) return 0;

        const freq = Array.from({ length: m }, () => new Array(26).fill(0));

        for (const word of words) {
            for (let j = 0; j < m; j++) {
                freq[j][word.charCodeAt(j) - 97]++;
            }
        }

        const dp = new Array(n + 1).fill(0);
        dp[0] = 1;

        for (let j = 0; j < m; j++) {
            for (let i = n; i >= 1; i--) {
                const count = freq[j][target.charCodeAt(i - 1) - 97];
                dp[i] = (dp[i] + dp[i - 1] * count) % mod;
            }
        }

        return dp[n];
    }
}