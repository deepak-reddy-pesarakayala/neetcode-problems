class Solution {
    findBuildings(heights: number[]): number[] {
        const result: number[] = [];
        let maxHeight = 0;

        for (let i = heights.length - 1; i >= 0; i--) {
            if (heights[i] > maxHeight) {
                result.push(i);
                maxHeight = heights[i];
            }
        }

        return result.reverse();
    }
}