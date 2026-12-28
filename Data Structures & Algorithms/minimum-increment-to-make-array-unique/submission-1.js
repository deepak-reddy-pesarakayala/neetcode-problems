class Solution {
    minIncrementForUnique(nums) {
        nums.sort((a, b) => a - b);

        let moves = 0;
        let next = 0;

        for (const num of nums) {
            if (num < next) {
                moves += next - num;
                next++;
            } else {
                next = num + 1;
            }
        }

        return moves;
    }
}