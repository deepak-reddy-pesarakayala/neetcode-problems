class Solution {
    public int cherryPickup(int[][] grid) {
        int m = grid.length;
        int n = grid[0].length;

        int[][][] dp = new int[m][n][n];

        for (int[][] row : dp) {
            for (int[] arr : row) {
                java.util.Arrays.fill(arr, Integer.MIN_VALUE);
            }
        }

        dp[0][0][n - 1] = grid[0][0] + grid[0][n - 1];

        int[] dir = {-1, 0, 1};

        for (int r = 1; r < m; r++) {
            for (int c1 = 0; c1 < n; c1++) {
                for (int c2 = 0; c2 < n; c2++) {
                    for (int d1 : dir) {
                        for (int d2 : dir) {
                            int prev1 = c1 - d1;
                            int prev2 = c2 - d2;

                            if (prev1 >= 0 && prev1 < n &&
                                prev2 >= 0 && prev2 < n &&
                                dp[r - 1][prev1][prev2] != Integer.MIN_VALUE) {

                                int cherries = grid[r][c1];

                                if (c1 != c2) {
                                    cherries += grid[r][c2];
                                }

                                dp[r][c1][c2] = Math.max(
                                    dp[r][c1][c2],
                                    dp[r - 1][prev1][prev2] + cherries
                                );
                            }
                        }
                    }
                }
            }
        }

        int ans = 0;

        for (int c1 = 0; c1 < n; c1++) {
            for (int c2 = 0; c2 < n; c2++) {
                ans = Math.max(ans, dp[m - 1][c1][c2]);
            }
        }

        return ans;
    }
}