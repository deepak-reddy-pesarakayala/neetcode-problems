class Solution {
    public int maxSumAfterPartitioning(int[] arr, int k) {
        int n = arr.length;
        int[] dp = new int[n + 1];

        for (int i = 1; i <= n; i++) {
            int maxVal = 0;
            int limit = Math.min(k, i);
            for (int len = 1; len <= limit; len++) {
                int idx = i - len;
                if (arr[idx] > maxVal) {
                    maxVal = arr[idx];
                }
                int candidate = dp[idx] + maxVal * len;
                if (candidate > dp[i]) {
                    dp[i] = candidate;
                }
            }
        }

        return dp[n];
    }
}