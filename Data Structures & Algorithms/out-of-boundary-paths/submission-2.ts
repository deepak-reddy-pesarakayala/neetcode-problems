class Solution {
    findPaths(m: number, n: number, maxMove: number, startRow: number, startColumn: number): number {
        const mod = 1000000007;
        let dp = Array.from({ length: m }, () => new Array(n).fill(0));
        dp[startRow][startColumn] = 1;

        let answer = 0;
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

        for (let move = 1; move <= maxMove; move++) {
            const next = Array.from({ length: m }, () => new Array(n).fill(0));

            for (let i = 0; i < m; i++) {
                for (let j = 0; j < n; j++) {
                    if (dp[i][j] === 0) continue;

                    for (const [dr, dc] of dirs) {
                        const nr = i + dr;
                        const nc = j + dc;

                        if (nr < 0 || nr >= m || nc < 0 || nc >= n) {
                            answer = (answer + dp[i][j]) % mod;
                        } else {
                            next[nr][nc] = (next[nr][nc] + dp[i][j]) % mod;
                        }
                    }
                }
            }

            dp = next;
        }

        return answer;
    }
}
