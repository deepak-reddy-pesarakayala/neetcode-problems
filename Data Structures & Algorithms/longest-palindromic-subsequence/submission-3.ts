class Solution {
    longestPalindromeSubseq(s: string): number {
        const n = s.length;
        const dp = new Array(n).fill(1);

        for (let i = n - 2; i >= 0; i--) {
            let prev = 0;
            dp[i] = 1;

            for (let j = i + 1; j < n; j++) {
                const temp = dp[j];

                if (s[i] === s[j]) {
                    dp[j] = prev + 2;
                } else {
                    dp[j] = Math.max(dp[j], dp[j - 1]);
                }

                prev = temp;
            }
        }

        return dp[n - 1];
    }
}
