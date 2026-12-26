class Solution {
    minOperations(nums: number[]): number {
        let operations = 0;

        for (let i = 0; i <= nums.length - 3; i++) {
            if (nums[i] === 0) {
                nums[i] ^= 1;
                nums[i + 1] ^= 1;
                nums[i + 2] ^= 1;
                operations++;
            }
        }

        for (const num of nums) {
            if (num === 0) return -1;
        }

        return operations;
    }
}