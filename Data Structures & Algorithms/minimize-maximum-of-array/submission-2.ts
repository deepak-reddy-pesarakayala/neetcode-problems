class Solution {
    minimizeArrayValue(nums: number[]): number {
        let sum = 0;
        let result = 0;

        for (let i = 0; i < nums.length; i++) {
            sum += nums[i];
            result = Math.max(result, Math.ceil(sum / (i + 1)));
        }

        return result;
    }
}