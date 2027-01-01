class Solution {
    findLongestChain(pairs: number[][]): number {
        pairs.sort((a, b) => a[1] - b[1]);

        let count = 0;
        let lastEnd = -Infinity;

        for (const pair of pairs) {
            if (pair[0] > lastEnd) {
                count++;
                lastEnd = pair[1];
            }
        }

        return count;
    }
}