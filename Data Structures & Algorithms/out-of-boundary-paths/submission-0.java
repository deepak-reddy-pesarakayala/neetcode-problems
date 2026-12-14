class Solution {
    public int findPaths(int m, int n, int maxMove, int startRow, int startColumn) {
        int mod = 1000000007;
        int[][] dp = new int[m][n];
        dp[startRow][startColumn] = 1;

        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        int result = 0;

        for (int move = 1; move <= maxMove; move++) {
            int[][] next = new int[m][n];

            for (int i = 0; i < m; i++) {
                for (int j = 0; j < n; j++) {
                    if (dp[i][j] == 0) {
                        continue;
                    }

                    for (int[] d : dirs) {
                        int r = i + d[0];
                        int c = j + d[1];

                        if (r < 0 || r >= m || c < 0 || c >= n) {
                            result = (result + dp[i][j]) % mod;
                        } else {
                            next[r][c] = (next[r][c] + dp[i][j]) % mod;
                        }
                    }
                }
            }

            dp = next;
        }

        return result;
    }
}