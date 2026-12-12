class Solution {
    countSquares(matrix: number[][]): number {
        const m = matrix.length;
        const n = matrix[0].length;
        const dp = new Array(n + 1).fill(0);
        let answer = 0;

        for (let i = 1; i <= m; i++) {
            let prev = 0;

            for (let j = 1; j <= n; j++) {
                const temp = dp[j];

                if (matrix[i - 1][j - 1] === 1) {
                    dp[j] = 1 + Math.min(
                        dp[j],
                        dp[j - 1],
                        prev
                    );
                    answer += dp[j];
                } else {
                    dp[j] = 0;
                }

                prev = temp;
            }
        }

        return answer;
    }
}