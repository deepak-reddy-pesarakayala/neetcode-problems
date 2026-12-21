class Solution {
    splitArraySameAverage(nums: number[]): boolean {
        const n = nums.length;
        const total = nums.reduce((sum, num) => sum + num, 0);

        for (let size = 1; size <= Math.floor(n / 2); size++) {
            if ((total * size) % n === 0) {
                const target = (total * size) / n;

                const dp: Set<number>[] = Array.from(
                    { length: size + 1 },
                    () => new Set<number>()
                );

                dp[0].add(0);

                for (const num of nums) {
                    for (let j = size; j >= 1; j--) {
                        for (const sum of dp[j - 1]) {
                            dp[j].add(sum + num);
                        }
                    }
                }

                if (dp[size].has(target)) {
                    return true;
                }
            }
        }

        return false;
    }
}