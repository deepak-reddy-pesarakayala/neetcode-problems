class Solution {
    private static final long MOD = 1_000_000_007L;

    private static final int[][] MOVES = {
        {4, 6},  
        {6, 8},    
        {7, 9},   
        {4, 8},   
        {0, 3, 9}, 
        {},       
        {0, 1, 7}, 
        {2, 6},    
        {1, 3},    
        {2, 4}     
    };

    public int knightDialer(int n) {
        if (n <= 0) {
            return 0;
        }

        long[] dp = new long[10];
        java.util.Arrays.fill(dp, 1L);

        for (int step = 1; step < n; step++) {
            long[] nextDp = new long[10];
            for (int from = 0; from < 10; from++) {
                long ways = dp[from];
                if (ways == 0L) {
                    continue;
                }
                for (int to : MOVES[from]) {
                    nextDp[to] = (nextDp[to] + ways) % MOD;
                }
            }
            dp = nextDp;
        }

        long total = 0L;
        for (long count : dp) {
            total = (total + count) % MOD;
        }

        return (int) total;
    }
}