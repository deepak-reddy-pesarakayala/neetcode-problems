class Solution {
    private static final int MOD = 1_000_000_007;

    public int countSteppingNumbers(String low, String high) {
        long highCount = count(high);
        long lowCount = count(low);

        long ans = (highCount - lowCount + MOD) % MOD;

        if (isStepping(low)) {
            ans = (ans + 1) % MOD;
        }

        return (int) ans;
    }

    private long count(String s) {
        int n = s.length();

        long[][][] dp = new long[n + 1][11][2];
        dp[0][10][1] = 1;

        for (int pos = 0; pos < n; pos++) {
            for (int prev = 0; prev <= 10; prev++) {
                for (int tight = 0; tight <= 1; tight++) {
                    long ways = dp[pos][prev][tight];

                    if (ways == 0) continue;

                    int limit = tight == 1 ? s.charAt(pos) - '0' : 9;

                    for (int digit = 0; digit <= limit; digit++) {
                        int newTight = (tight == 1 && digit == limit) ? 1 : 0;

                        if (prev == 10 && digit == 0) {
                            dp[pos + 1][10][newTight] =
                                (dp[pos + 1][10][newTight] + ways) % MOD;
                        } else if (prev == 10 || Math.abs(digit - prev) == 1) {
                            dp[pos + 1][digit][newTight] =
                                (dp[pos + 1][digit][newTight] + ways) % MOD;
                        }
                    }
                }
            }
        }

        long result = 0;

        for (int prev = 0; prev < 10; prev++) {
            for (int tight = 0; tight < 2; tight++) {
                result = (result + dp[n][prev][tight]) % MOD;
            }
        }

        return result;
    }

    private boolean isStepping(String s) {
        for (int i = 1; i < s.length(); i++) {
            if (Math.abs(s.charAt(i) - s.charAt(i - 1)) != 1) {
                return false;
            }
        }
        return true;
    }
}