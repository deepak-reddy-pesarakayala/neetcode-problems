class Solution {
    public int maxPalindromes(String s, int k) {
        int n = s.length();
        boolean[][] isPal = new boolean[n][n];

        for (int len = 1; len <= n; len++) {
            for (int i = 0; i + len - 1 < n; i++) {
                int j = i + len - 1;
                if (s.charAt(i) == s.charAt(j) && (len <= 2 || isPal[i + 1][j - 1])) {
                    isPal[i][j] = true;
                }
            }
        }

        int[] dp = new int[n];
        for (int i = 0; i < n; i++) {
            if (i > 0) {
                dp[i] = dp[i - 1];
            }

            for (int len = k; len <= k + 1; len++) {
                int start = i - len + 1;
                if (start >= 0 && isPal[start][i]) {
                    int prev = (start > 0) ? dp[start - 1] : 0;
                    if (prev + 1 > dp[i]) {
                        dp[i] = prev + 1;
                    }
                }
            }
        }

        return dp[n - 1];
    }
}
