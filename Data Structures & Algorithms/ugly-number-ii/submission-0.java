class Solution {
    public int nthUglyNumber(int n) {
        int[] dp = new int[n];
        dp[0] = 1;

        int i2 = 0;
        int i3 = 0;
        int i5 = 0;

        for (int k = 1; k < n; k++) {
            int next2 = dp[i2] * 2;
            int next3 = dp[i3] * 3;
            int next5 = dp[i5] * 5;

            int nextVal = Math.min(next2, Math.min(next3, next5));
            dp[k] = nextVal;

            if (nextVal == next2) {
                i2++;
            }
            if (nextVal == next3) {
                i3++;
            }
            if (nextVal == next5) {
                i5++;
            }
        }

        return dp[n - 1];
    }
}