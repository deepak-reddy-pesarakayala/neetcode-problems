class Solution {
    public int numWays(String[] words, String target) {
        int mod = 1000000007;
        int m = words[0].length();
        int n = target.length();

        int[][] freq = new int[m][26];

        for (String word : words) {
            for (int j = 0; j < m; j++) {
                freq[j][word.charAt(j) - 'a']++;
            }
        }

        long[] dp = new long[n + 1];
        dp[0] = 1;

        for (int j = 0; j < m; j++) {
            for (int i = n; i >= 1; i--) {
                int count = freq[j][target.charAt(i - 1) - 'a'];

                dp[i] = (dp[i] + dp[i - 1] * count) % mod;
            }
        }

        return (int) dp[n];
    }
}