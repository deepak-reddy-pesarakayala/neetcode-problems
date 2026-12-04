class Solution {
    mostPoints(questions: number[][]): number {
        const n = questions.length;
        const dp = new Array(n + 1).fill(0);

        for (let i = n - 1; i >= 0; i--) {
            const points = questions[i][0];
            const skip = questions[i][1];
            const next = i + skip + 1;

            const solve = points + (next < n ? dp[next] : 0);
            const ignore = dp[i + 1];

            dp[i] = Math.max(solve, ignore);
        }

        return dp[0];
    }
}