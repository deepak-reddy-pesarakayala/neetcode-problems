class Solution {
    public int kInversePairs(int n, int k) {
        int mod = 1_000_000_007;

        if (k > n * (n - 1) / 2) {
            return 0;
        }

        int[] dp = new int[k + 1];
        dp[0] = 1;

        for (int i = 1; i <= n; i++) {
            int[] next = new int[k + 1];
            long sum = 0;

            for (int j = 0; j <= k; j++) {
                sum += dp[j];

                if (j >= i) {
                    sum -= dp[j - i];
                }

                sum = (sum + mod) % mod;
                next[j] = (int) sum;
            }

            dp = next;
        }

        return dp[k];
    }
}
