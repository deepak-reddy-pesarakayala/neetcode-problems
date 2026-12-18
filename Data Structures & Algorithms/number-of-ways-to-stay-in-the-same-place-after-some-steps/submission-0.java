class Solution {
    public int numWays(int steps, int arrLen) {
        int mod = 1_000_000_007;
        int max = Math.min(arrLen, steps / 2 + 1);

        int[] dp = new int[max];
        dp[0] = 1;

        for (int s = 1; s <= steps; s++) {
            int[] next = new int[max];

            for (int i = 0; i < max; i++) {
                next[i] = dp[i];

                if (i > 0) {
                    next[i] = (next[i] + dp[i - 1]) % mod;
                }

                if (i + 1 < max) {
                    next[i] = (next[i] + dp[i + 1]) % mod;
                }
            }

            dp = next;
        }

        return dp[0];
    }
}