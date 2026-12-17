class Solution {
    profitableSchemes(n: number, minProfit: number, group: number[], profit: number[]): number {
        const mod = 1000000007;

        const dp = Array.from({ length: n + 1 }, () =>
            new Array(minProfit + 1).fill(0)
        );

        dp[0][0] = 1;

        for (let i = 0; i < group.length; i++) {
            const members = group[i];
            const earned = profit[i];

            for (let j = n; j >= members; j--) {
                for (let p = minProfit; p >= 0; p--) {
                    const newProfit = Math.min(minProfit, p + earned);

                    dp[j][newProfit] = (
                        dp[j][newProfit] + dp[j - members][p]
                    ) % mod;
                }
            }
        }

        let answer = 0;

        for (let j = 0; j <= n; j++) {
            answer = (answer + dp[j][minProfit]) % mod;
        }

        return answer;
    }
}