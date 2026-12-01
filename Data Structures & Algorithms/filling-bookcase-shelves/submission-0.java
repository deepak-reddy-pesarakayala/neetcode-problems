class Solution {
    public int minHeightShelves(int[][] books, int shelfWidth) {
        int n = books.length;
        int[] dp = new int[n + 1];

        for (int i = 0; i < n; i++) {
            int widthUsed = books[i][0];
            int maxHeight = books[i][1];
            dp[i + 1] = dp[i] + maxHeight;

            for (int j = i - 1; j >= 0; j--) {
                widthUsed += books[j][0];
                if (widthUsed > shelfWidth) {
                    break;
                }
                if (books[j][1] > maxHeight) {
                    maxHeight = books[j][1];
                }
                int candidate = dp[j] + maxHeight;
                if (candidate < dp[i + 1]) {
                    dp[i + 1] = candidate;
                }
            }
        }

        return dp[n];
    }
}