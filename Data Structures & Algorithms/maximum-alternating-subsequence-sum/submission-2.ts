class Solution {
    maxAlternatingSum(nums: number[]): number {
        let even = 0;
        let odd = 0;

        for (const num of nums) {
            const newEven = Math.max(even, odd + num);
            const newOdd = Math.max(odd, even - num);

            even = newEven;
            odd = newOdd;
        }

        return even;
    }
}