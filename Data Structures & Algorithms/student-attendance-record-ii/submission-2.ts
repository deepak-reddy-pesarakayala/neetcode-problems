class Solution {
    checkRecord(n: number): number {
        const mod = 1000000007;
        const dp = Array.from({ length: n + 1 }, () =>
            Array.from({ length: 2 }, () => new Array(3).fill(0))
        );

        dp[0][0][0] = 1;

        for (let i = 1; i <= n; i++) {
            for (let a = 0; a <= 1; a++) {
                for (let l = 0; l <= 2; l++) {
                    const ways = dp[i - 1][a][l];

                    dp[i][a][0] = (dp[i][a][0] + ways) % mod;

                    if (l < 2) {
                        dp[i][a][l + 1] = (dp[i][a][l + 1] + ways) % mod;
                    }

                    if (a === 0) {
                        dp[i][1][0] = (dp[i][1][0] + ways) % mod;
                    }
                }
            }
        }

        let answer = 0;

        for (let a = 0; a <= 1; a++) {
            for (let l = 0; l <= 2; l++) {
                answer = (answer + dp[n][a][l]) % mod;
            }
        }

        return answer;
    }
}
