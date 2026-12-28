class Solution {
    minSwaps(nums) {
        const n = nums.length;
        const ones = nums.reduce((sum, num) => sum + num, 0);

        if (ones <= 1) return 0;

        let zeros = 0;

        for (let i = 0; i < ones; i++) {
            if (nums[i] === 0) zeros++;
        }

        let minSwaps = zeros;

        for (let i = ones; i < n + ones; i++) {
            if (nums[i % n] === 0) zeros++;

            if (nums[(i - ones) % n] === 0) zeros--;

            minSwaps = Math.min(minSwaps, zeros);
        }

        return minSwaps;
    }
}