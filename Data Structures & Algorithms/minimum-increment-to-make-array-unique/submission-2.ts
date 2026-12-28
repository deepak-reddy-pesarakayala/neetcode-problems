class Solution {
    minIncrementForUnique(nums: number[]): number {
        nums.sort((a, b) => a - b);

        let moves = 0;

        for (let i = 1; i < nums.length; i++) {
            if (nums[i] <= nums[i - 1]) {
                const newValue = nums[i - 1] + 1;
                moves += newValue - nums[i];
                nums[i] = newValue;
            }
        }

        return moves;
    }
}