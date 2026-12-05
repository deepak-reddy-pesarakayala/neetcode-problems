class Solution {
    countGoodStrings(low: number, high: number, zero: number, one: number): number {
        const mod = 1000000007;
        const dp = new Array(high + 1).fill(0);
        dp[0] = 1;

        let answer = 0;

        for (let i = 0; i <= high; i++) {
            if (i >= low) {
                answer = (answer + dp[i]) % mod;
            }

            if (i + zero <= high) {
                dp[i + zero] = (dp[i + zero] + dp[i]) % mod;
            }

            if (i + one <= high) {
                dp[i + one] = (dp[i + one] + dp[i]) % mod;
            }
        }

        return answer;
    }
}