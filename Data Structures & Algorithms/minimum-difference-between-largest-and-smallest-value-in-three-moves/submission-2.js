class Solution {
    minDifference(nums) {
        const n = nums.length;

        if (n <= 4) return 0;

        nums.sort((a, b) => a - b);

        let result = Infinity;

        for (let i = 0; i <= 3; i++) {
            result = Math.min(
                result,
                nums[n - 4 + i] - nums[i]
            );
        }

        return result;
    }
}
