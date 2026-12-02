class Solution {
    validPartition(nums: number[]): boolean {
        const n = nums.length;
        const dp = new Array(n + 1).fill(false);
        dp[0] = true;

        for (let i = 2; i <= n; i++) {
            if (dp[i - 2] && nums[i - 1] === nums[i - 2]) {
                dp[i] = true;
            }

            if (i >= 3 && dp[i - 3]) {
                const a = nums[i - 3];
                const b = nums[i - 2];
                const c = nums[i - 1];

                if (
                    (a === b && b === c) ||
                    (a + 1 === b && b + 1 === c)
                ) {
                    dp[i] = true;
                }
            }
        }

        return dp[n];
    }
}