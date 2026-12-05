class Solution {
    new21Game(n: number, k: number, maxPts: number): number {
        if (k === 0 || n >= k + maxPts - 1) return 1;

        const dp = new Array(n + 1).fill(0);
        dp[0] = 1;

        let windowSum = 1;
        let answer = 0;

        for (let i = 1; i <= n; i++) {
            dp[i] = windowSum / maxPts;

            if (i < k) {
                windowSum += dp[i];
            } else {
                answer += dp[i];
            }

            if (i - maxPts >= 0 && i - maxPts < k) {
                windowSum -= dp[i - maxPts];
            }
        }

        return answer;
    }
}