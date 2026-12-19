class Solution {
    public int minDifficulty(int[] jobDifficulty, int d) {
        int n = jobDifficulty.length;

        if (n < d) {
            return -1;
        }

        int[][] dp = new int[d + 1][n + 1];

        for (int i = 0; i <= d; i++) {
            java.util.Arrays.fill(dp[i], Integer.MAX_VALUE);
        }

        dp[0][0] = 0;

        for (int day = 1; day <= d; day++) {
            for (int i = day; i <= n; i++) {
                int max = 0;

                for (int j = i - 1; j >= day - 1; j--) {
                    max = Math.max(max, jobDifficulty[j]);

                    if (dp[day - 1][j] != Integer.MAX_VALUE) {
                        dp[day][i] = Math.min(
                            dp[day][i],
                            dp[day - 1][j] + max
                        );
                    }
                }
            }
        }

        return dp[d][n];
    }
}
