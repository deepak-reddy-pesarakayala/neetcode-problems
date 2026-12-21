class Solution {
    public int findRotateSteps(String ring, String key) {
        int n = ring.length();
        int m = key.length();

        int[][] dp = new int[m + 1][n];

        for (int i = m - 1; i >= 0; i--) {
            java.util.Arrays.fill(dp[i], Integer.MAX_VALUE / 2);

            for (int j = 0; j < n; j++) {
                for (int k = 0; k < n; k++) {
                    if (ring.charAt(k) == key.charAt(i)) {
                        int dist = Math.abs(j - k);
                        int rotate = Math.min(dist, n - dist);

                        dp[i][j] = Math.min(
                            dp[i][j],
                            rotate + 1 + dp[i + 1][k]
                        );
                    }
                }
            }
        }

        return dp[0][0];
    }
}