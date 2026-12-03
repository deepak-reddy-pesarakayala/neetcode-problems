class Solution {
    findNumberOfLIS(nums) {
        const n = nums.length;
        const dp = Array(n).fill(1);
        const count = Array(n).fill(1);

        let maxLength = 1;

        for (let i = 0; i < n; i++) {
            for (let j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    if (dp[j] + 1 > dp[i]) {
                        dp[i] = dp[j] + 1;
                        count[i] = count[j];
                    } else if (dp[j] + 1 === dp[i]) {
                        count[i] += count[j];
                    }
                }
            }

            maxLength = Math.max(maxLength, dp[i]);
        }

        let result = 0;

        for (let i = 0; i < n; i++) {
            if (dp[i] === maxLength) {
                result += count[i];
            }
        }

        return result;
    }
}