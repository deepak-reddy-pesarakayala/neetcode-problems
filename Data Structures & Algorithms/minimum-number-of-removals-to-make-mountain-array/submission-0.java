class Solution {
    public int minimumMountainRemovals(int[] nums) {
        int n = nums.length;
        int[] inc = new int[n];
        int[] dec = new int[n];

        for (int i = 0; i < n; i++) {
            inc[i] = 1;
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i] && inc[j] + 1 > inc[i]) {
                    inc[i] = inc[j] + 1;
                }
            }
        }

        for (int i = n - 1; i >= 0; i--) {
            dec[i] = 1;
            for (int j = i + 1; j < n; j++) {
                if (nums[j] < nums[i] && dec[j] + 1 > dec[i]) {
                    dec[i] = dec[j] + 1;
                }
            }
        }

        int maxMountainLen = 0;
        for (int p = 1; p < n - 1; p++) {
            if (inc[p] > 1 && dec[p] > 1) {
                int len = inc[p] + dec[p] - 1;
                if (len > maxMountainLen) {
                    maxMountainLen = len;
                }
            }
        }

        return n - maxMountainLen;
    }
}