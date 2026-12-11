class Solution {
    public int lenLongestFibSubseq(int[] arr) {
        int n = arr.length;
        java.util.Map<Integer, Integer> indexMap = new java.util.HashMap<>(n * 2);
        for (int i = 0; i < n; i++) {
            indexMap.put(arr[i], i);
        }

        int[][] dp = new int[n][n];
        int maxLen = 0;

        for (int j = 1; j < n; j++) {
            for (int i = 0; i < j; i++) {
                int needed = arr[j] - arr[i];
                if (needed >= arr[i]) {
                    dp[i][j] = 2;
                    continue;
                }

                Integer k = indexMap.get(needed);
                if (k != null && k < i) {
                    dp[i][j] = dp[k][i] + 1;
                    if (dp[i][j] > maxLen) {
                        maxLen = dp[i][j];
                    }
                } else {
                    dp[i][j] = 2;
                }
            }
        }

        return maxLen >= 3 ? maxLen : 0;
    }
}