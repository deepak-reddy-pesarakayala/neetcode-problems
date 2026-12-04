class Solution {
    public long maxUncrossedLines(int[] nums1, int[] nums2) {
        int m = nums1.length;
        int n = nums2.length;
        long[] dp = new long[n + 1];

        for (int i = 0; i < m; i++) {
            long prevDiag = 0L;
            int a = nums1[i];
            for (int j = 0; j < n; j++) {
                long temp = dp[j + 1];
                if (a == nums2[j]) {
                    dp[j + 1] = prevDiag + 1L;
                } else if (dp[j] > dp[j + 1]) {
                    dp[j + 1] = dp[j];
                }
                prevDiag = temp;
            }
        }

        return dp[n];
    }
}