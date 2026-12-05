class Solution {
    bestTeamScore(scores: number[], ages: number[]): number {
        const players = scores.map((score, i) => [ages[i], score]);

        players.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

        const n = scores.length;
        const dp = new Array(n).fill(0);
        let answer = 0;

        for (let i = 0; i < n; i++) {
            dp[i] = players[i][1];

            for (let j = 0; j < i; j++) {
                if (players[j][1] <= players[i][1]) {
                    dp[i] = Math.max(dp[i], dp[j] + players[i][1]);
                }
            }

            answer = Math.max(answer, dp[i]);
        }

        return answer;
    }
}