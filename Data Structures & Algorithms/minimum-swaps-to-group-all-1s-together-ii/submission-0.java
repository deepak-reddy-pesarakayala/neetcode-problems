class Solution {
    public int minSwaps(int[] nums) {
        int n = nums.length;
        int ones = 0;

        for (int num : nums) {
            ones += num;
        }

        if (ones == 0 || ones == n) {
            return 0;
        }

        int zeros = 0;

        for (int i = 0; i < ones; i++) {
            if (nums[i] == 0) {
                zeros++;
            }
        }

        int minSwaps = zeros;

        for (int i = ones; i < n + ones; i++) {
            if (nums[i % n] == 0) {
                zeros++;
            }

            if (nums[(i - ones) % n] == 0) {
                zeros--;
            }

            minSwaps = Math.min(minSwaps, zeros);
        }

        return minSwaps;
    }
}