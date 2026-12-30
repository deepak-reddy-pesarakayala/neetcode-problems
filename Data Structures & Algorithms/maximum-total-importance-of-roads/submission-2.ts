class Solution {
    maximumImportance(n: number, roads: number[][]): number {
        const degree = new Array(n).fill(0);

        for (const [u, v] of roads) {
            degree[u]++;
            degree[v]++;
        }

        degree.sort((a, b) => a - b);

        let result = 0;

        for (let i = 0; i < n; i++) {
            result += degree[i] * (i + 1);
        }

        return result;
    }
}