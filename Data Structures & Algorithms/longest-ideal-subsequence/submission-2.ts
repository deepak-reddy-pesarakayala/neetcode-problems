class Solution {
    longestIdealString(s: string, k: number): number {
        const dp = new Array(26).fill(0);
        let answer = 0;

        for (const ch of s) {
            const curr = ch.charCodeAt(0) - 97;
            let best = 0;

            for (let j = Math.max(0, curr - k); j <= Math.min(25, curr + k); j++) {
                best = Math.max(best, dp[j]);
            }

            dp[curr] = best + 1;
            answer = Math.max(answer, dp[curr]);
        }

        return answer;
    }
}
