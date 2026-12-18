class Solution {
    getLengthOfOptimalCompression(s: string, k: number): number {
        const n = s.length;
        const dp = Array.from(
            { length: n + 1 },
            () => new Array(k + 1).fill(Infinity)
        );

        dp[0][0] = 0;

        for (let i = 1; i <= n; i++) {
            for (let j = 0; j <= k; j++) {
                if (j > 0) {
                    dp[i][j] = dp[i - 1][j - 1];
                }

                let same = 0;
                let deleted = 0;

                for (let p = i; p >= 1; p--) {
                    if (s[p - 1] === s[i - 1]) {
                        same++;
                    } else {
                        deleted++;
                    }

                    if (deleted > j) break;

                    const cost = same === 1 ? 1 :
                        same < 10 ? 2 :
                        same < 100 ? 3 : 4;

                    dp[i][j] = Math.min(
                        dp[i][j],
                        dp[p - 1][j - deleted] + cost
                    );
                }
            }
        }

        return dp[n][k];
    }
}