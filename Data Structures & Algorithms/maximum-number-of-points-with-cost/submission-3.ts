class Solution {
    maxPoints(points: number[][]): number {
        const m = points.length;
        const n = points[0].length;

        let dp = [...points[0]];

        for (let i = 1; i < m; i++) {
            const left = new Array(n);
            const right = new Array(n);
            const next = new Array(n);

            left[0] = dp[0];

            for (let j = 1; j < n; j++) {
                left[j] = Math.max(dp[j], left[j - 1] - 1);
            }

            right[n - 1] = dp[n - 1];

            for (let j = n - 2; j >= 0; j--) {
                right[j] = Math.max(dp[j], right[j + 1] - 1);
            }

            for (let j = 0; j < n; j++) {
                next[j] = points[i][j] + Math.max(left[j], right[j]);
            }

            dp = next;
        }

        return Math.max(...dp);
    }
}
