class Solution {
    nthUglyNumber(n: number): number {
        const dp = new Array(n).fill(1);
        let i2 = 0, i3 = 0, i5 = 0;

        for (let i = 1; i < n; i++) {
            const a = dp[i2] * 2;
            const b = dp[i3] * 3;
            const c = dp[i5] * 5;

            dp[i] = Math.min(a, b, c);

            if (dp[i] === a) i2++;
            if (dp[i] === b) i3++;
            if (dp[i] === c) i5++;
        }

        return dp[n - 1];
    }
}