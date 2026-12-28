class Solution {
    minSwaps(nums: number[]): number {
        const n = nums.length;
        const ones = nums.reduce((sum, num) => sum + num, 0);

        if (ones <= 1) return 0;

        let count = 0;

        for (let i = 0; i < ones; i++) {
            count += nums[i];
        }

        let maxOnes = count;

        for (let i = 1; i < n; i++) {
            count += nums[(i + ones - 1) % n];
            count -= nums[i - 1];
            maxOnes = Math.max(maxOnes, count);
        }

        return ones - maxOnes;
    }
}