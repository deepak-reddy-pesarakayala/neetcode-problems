class Solution {
    private static final long MOD = 1_000_000_007L;

    public int countGoodStrings(int low, int high, int zero, int one) {
        long[] dp = new long[high + 1];
        dp[0] = 1L;

        for (int len = 1; len <= high; len++) {
            long ways = 0L;
            if (len >= zero) {
                ways += dp[len - zero];
            }
            if (len >= one) {
                ways += dp[len - one];
            }
            dp[len] = ways % MOD;
        }

        long total = 0L;
        for (int len = low; len <= high; len++) {
            total = (total + dp[len]) % MOD;
        }

        return (int) total;
    }
}