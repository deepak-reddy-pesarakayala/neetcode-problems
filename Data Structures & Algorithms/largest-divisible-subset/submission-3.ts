class Solution {
    largestDivisibleSubset(nums: number[]): number[] {
        nums.sort((a, b) => a - b);

        const n = nums.length;
        const dp = new Array(n).fill(1);
        const parent = new Array(n).fill(-1);

        let maxIndex = 0;

        for (let i = 1; i < n; i++) {
            for (let j = 0; j < i; j++) {
                if (nums[i] % nums[j] === 0 && dp[j] + 1 > dp[i]) {
                    dp[i] = dp[j] + 1;
                    parent[i] = j;
                }
            }

            if (dp[i] > dp[maxIndex]) {
                maxIndex = i;
            }
        }

        const answer: number[] = [];

        while (maxIndex !== -1) {
            answer.push(nums[maxIndex]);
            maxIndex = parent[maxIndex];
        }

        return answer;
    }
}