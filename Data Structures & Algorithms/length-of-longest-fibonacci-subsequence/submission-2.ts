class Solution {
    lenLongestFibSubseq(arr: number[]): number {
        const n = arr.length;
        const index = new Map<number, number>();

        for (let i = 0; i < n; i++) {
            index.set(arr[i], i);
        }

        const dp = Array.from({ length: n }, () => new Array(n).fill(2));
        let answer = 0;

        for (let j = 0; j < n; j++) {
            for (let k = j + 1; k < n; k++) {
                const prev = arr[k] - arr[j];

                if (prev < arr[j] && index.has(prev)) {
                    const i = index.get(prev)!;
                    dp[j][k] = dp[i][j] + 1;
                    answer = Math.max(answer, dp[j][k]);
                }
            }
        }

        return answer >= 3 ? answer : 0;
    }
}
