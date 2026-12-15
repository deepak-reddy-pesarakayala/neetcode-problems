class Solution {
    public int longestIdealString(String s, int k) {
        int[] dp = new int[26];
        int result = 0;

        for (char ch : s.toCharArray()) {
            int curr = ch - 'a';
            int max = 0;

            for (int i = 0; i < 26; i++) {
                if (Math.abs(curr - i) <= k) {
                    max = Math.max(max, dp[i]);
                }
            }

            dp[curr] = Math.max(dp[curr], max + 1);
            result = Math.max(result, dp[curr]);
        }

        return result;
    }
}
