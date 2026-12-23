class Solution {
    public int connectTwoGroups(List<List<Integer>> cost) {
        int m = cost.size();
        int n = cost.get(0).size();
        int size = 1 << n;

        int[] minCost = new int[n];

        for (int j = 0; j < n; j++) {
            minCost[j] = Integer.MAX_VALUE;
            for (int i = 0; i < m; i++) {
                minCost[j] = Math.min(minCost[j], cost.get(i).get(j));
            }
        }

        int[][] dp = new int[m + 1][size];

        for (int[] row : dp) {
            Arrays.fill(row, Integer.MAX_VALUE / 2);
        }

        dp[0][0] = 0;

        for (int i = 0; i < m; i++) {
            for (int mask = 0; mask < size; mask++) {
                if (dp[i][mask] == Integer.MAX_VALUE / 2) {
                    continue;
                }

                for (int j = 0; j < n; j++) {
                    int newMask = mask | (1 << j);

                    dp[i + 1][newMask] = Math.min(
                        dp[i + 1][newMask],
                        dp[i][mask] + cost.get(i).get(j)
                    );
                }
            }
        }

        int ans = Integer.MAX_VALUE;

        for (int mask = 0; mask < size; mask++) {
            int total = dp[m][mask];

            for (int j = 0; j < n; j++) {
                if ((mask & (1 << j)) == 0) {
                    total += minCost[j];
                }
            }

            ans = Math.min(ans, total);
        }

        return ans;
    }
}