class Solution {
    maxScoreSightseeingPair(values: number[]): number {
        let maxLeft = values[0];
        let result = -Infinity;

        for (let j = 1; j < values.length; j++) {
            result = Math.max(result, maxLeft + values[j] - j);
            maxLeft = Math.max(maxLeft, values[j] + j);
        }

        return result;
    }
}