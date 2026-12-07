class Solution {
    public int maxScore(int[] nums) {
        int m = nums.length;
        int[][] gcdCache = new int[m][m];
        for (int i = 0; i < m; i++) {
            for (int j = i + 1; j < m; j++) {
                gcdCache[i][j] = gcd(nums[i], nums[j]);
            }
        }

        int totalMasks = 1 << m;
        int[] dp = new int[totalMasks];

        for (int mask = 0; mask < totalMasks; mask++) {
            int bits = Integer.bitCount(mask);
            if ((bits & 1) == 1) {
                continue;
            }

            int op = (bits >> 1) + 1;

            for (int i = 0; i < m; i++) {
                if (((mask >> i) & 1) == 1) {
                    continue;
                }
                for (int j = i + 1; j < m; j++) {
                    if (((mask >> j) & 1) == 1) {
                        continue;
                    }
                    int nextMask = mask | (1 << i) | (1 << j);
                    int candidate = dp[mask] + op * gcdCache[i][j];
                    if (candidate > dp[nextMask]) {
                        dp[nextMask] = candidate;
                    }
                }
            }
        }

        return dp[totalMasks - 1];
    }

    private int gcd(int a, int b) {
        while (b != 0) {
            int temp = a % b;
            a = b;
            b = temp;
        }
        return a;
    }
}