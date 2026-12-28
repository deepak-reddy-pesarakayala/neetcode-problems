class Solution {
    maxAbsoluteSum(nums: number[]): number {
        let maxSum = 0;
        let minSum = 0;
        let currentMax = 0;
        let currentMin = 0;

        for (const num of nums) {
            currentMax = Math.max(0, currentMax + num);
            currentMin = Math.min(0, currentMin + num);

            maxSum = Math.max(maxSum, currentMax);
            minSum = Math.min(minSum, currentMin);
        }

        return Math.max(maxSum, Math.abs(minSum));
    }
}