class Solution {
    deleteAndEarn(nums) {
        const points = Array(10001).fill(0);

        for (const num of nums) {
            points[num] += num;
        }

        let prev2 = 0;
        let prev1 = 0;

        for (const point of points) {
            const current = Math.max(prev1, prev2 + point);
            prev2 = prev1;
            prev1 = current;
        }

        return prev1;
    }
}