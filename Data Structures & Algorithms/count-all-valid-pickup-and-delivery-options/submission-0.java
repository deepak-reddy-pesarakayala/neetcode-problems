class Solution {
    private static final long MOD = 1_000_000_007L;

    public int countOrders(int n) {
        long ways = 1L;

        for (int i = 2; i <= n; i++) {
            long choices = (long) i * (2L * i - 1L) % MOD;
            ways = (ways * choices) % MOD;
        }

        return (int) ways;
    }
}