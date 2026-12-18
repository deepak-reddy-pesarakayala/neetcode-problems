class Solution {
    public int getLengthOfOptimalCompression(String s, int k) {
        int n = s.length();
        int[][] dp = new int[n + 1][k + 1];

        for (int i = 0; i <= n; i++) {
            java.util.Arrays.fill(dp[i], 10000);
        }

        for (int j = 0; j <= k; j++) {
            dp[n][j] = 0;
        }

        for (int i = n - 1; i >= 0; i--) {
            for (int j = 0; j <= k; j++) {
                if (j > 0) {
                    dp[i][j] = dp[i + 1][j - 1];
                }

                int same = 0;
                int deleted = 0;

                for (int l = i; l < n; l++) {
                    if (s.charAt(l) == s.charAt(i)) {
                        same++;
                    } else {
                        deleted++;
                    }

                    if (deleted > j) {
                        break;
                    }

                    int len = 1;
                    if (same >= 100) {
                        len += 3;
                    } else if (same >= 10) {
                        len += 2;
                    } else if (same >= 2) {
                        len += 1;
                    }

                    dp[i][j] = Math.min(
                        dp[i][j],
                        len + dp[l + 1][j - deleted]
                    );
                }
            }
        }

        return dp[0][k];
    }
}