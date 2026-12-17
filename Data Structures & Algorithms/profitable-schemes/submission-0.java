class Solution {
    public int profitableSchemes(int n, int minProfit, int[] group, int[] profit) {
        int mod = 1000000007;
        int[][] dp = new int[n + 1][minProfit + 1];

        dp[0][0] = 1;

        for (int i = 0; i < group.length; i++) {
            for (int j = n; j >= group[i]; j--) {
                for (int p = minProfit; p >= 0; p--) {
                    int newProfit = Math.min(minProfit, p + profit[i]);

                    dp[j][newProfit] = (dp[j][newProfit] + dp[j - group[i]][p]) % mod;
                }
            }
        }

        int result = 0;

        for (int j = 0; j <= n; j++) {
            result = (result + dp[j][minProfit]) % mod;
        }

        return result;
    }
}