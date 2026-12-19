class Solution {
    minDifficulty(jobDifficulty: number[], d: number): number {
        const n = jobDifficulty.length;

        if (n < d) return -1;

        let dp = new Array(n).fill(Infinity);
        let maxDiff = 0;

        for (let i = 0; i < n; i++) {
            maxDiff = Math.max(maxDiff, jobDifficulty[i]);
            dp[i] = maxDiff;
        }

        for (let day = 2; day <= d; day++) {
            const next = new Array(n).fill(Infinity);

            for (let i = day - 1; i < n; i++) {
                let maxDiff = 0;

                for (let j = i; j >= day - 1; j--) {
                    maxDiff = Math.max(maxDiff, jobDifficulty[j]);

                    next[i] = Math.min(
                        next[i],
                        dp[j - 1] + maxDiff
                    );
                }
            }

            dp = next;
        }

        return dp[n - 1];
    }
}