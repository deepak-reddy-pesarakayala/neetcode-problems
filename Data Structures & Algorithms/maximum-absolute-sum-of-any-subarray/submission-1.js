class Solution {
    maxAbsoluteSum(nums) {
        let prefixSum = 0;
        let maxPrefix = 0;
        let minPrefix = 0;
        let result = 0;

        for (const num of nums) {
            prefixSum += num;

            result = Math.max(
                result,
                Math.abs(prefixSum - maxPrefix),
                Math.abs(prefixSum - minPrefix)
            );

            maxPrefix = Math.max(maxPrefix, prefixSum);
            minPrefix = Math.min(minPrefix, prefixSum);
        }

        return result;
    }
}