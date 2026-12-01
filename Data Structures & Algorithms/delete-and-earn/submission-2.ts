class Solution {
    deleteAndEarn(nums: number[]): number {
        const points = new Array(10001).fill(0);

        for (const num of nums) {
            points[num] += num;
        }

        let prev2 = 0;
        let prev1 = 0;

        for (let i = 1; i <= 10000; i++) {
            const curr = Math.max(prev1, prev2 + points[i]);
            prev2 = prev1;
            prev1 = curr;
        }

        return prev1;
    }
}