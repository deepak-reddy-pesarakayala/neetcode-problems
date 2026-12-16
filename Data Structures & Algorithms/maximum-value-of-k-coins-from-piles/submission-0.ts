class Solution {
    maxValueOfCoins(piles: number[][], k: number): number {
        const dp = new Array(k + 1).fill(0);

        for (const pile of piles) {
            const prefix = [0];

            for (const coin of pile) {
                prefix.push(prefix[prefix.length - 1] + coin);
            }

            for (let j = k; j >= 1; j--) {
                for (let x = 1; x <= Math.min(j, pile.length); x++) {
                    dp[j] = Math.max(dp[j], dp[j - x] + prefix[x]);
                }
            }
        }

        return dp[k];
    }
}