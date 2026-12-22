class Solution {
    private Boolean[][][] memo;

    public boolean isScramble(String s1, String s2) {
        int n = s1.length();

        memo = new Boolean[n][n][n + 1];

        return solve(s1, s2, 0, 0, n);
    }

    private boolean solve(String s1, String s2, int i, int j, int len) {
        if (s1.substring(i, i + len).equals(s2.substring(j, j + len))) {
            return true;
        }

        if (memo[i][j][len] != null) {
            return memo[i][j][len];
        }

        int[] count = new int[26];

        for (int k = 0; k < len; k++) {
            count[s1.charAt(i + k) - 'a']++;
            count[s2.charAt(j + k) - 'a']--;
        }

        for (int x : count) {
            if (x != 0) {
                return memo[i][j][len] = false;
            }
        }

        for (int k = 1; k < len; k++) {
            if (solve(s1, s2, i, j, k) &&
                solve(s1, s2, i + k, j + k, len - k)) {
                return memo[i][j][len] = true;
            }

            if (solve(s1, s2, i, j + len - k, k) &&
                solve(s1, s2, i + k, j, len - k)) {
                return memo[i][j][len] = true;
            }
        }

        return memo[i][j][len] = false;
    }
}