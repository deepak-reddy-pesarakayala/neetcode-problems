class Solution {
    knightDialer(n: number): number {
        const mod = 1000000007;
        const moves = [
            [4, 6],
            [6, 8],
            [7, 9],
            [4, 8],
            [0, 3, 9],
            [],
            [0, 1, 7],
            [2, 6],
            [1, 3],
            [2, 4]
        ];

        let dp = new Array(10).fill(1);

        for (let i = 1; i < n; i++) {
            const next = new Array(10).fill(0);

            for (let digit = 0; digit < 10; digit++) {
                for (const nextDigit of moves[digit]) {
                    next[nextDigit] = (next[nextDigit] + dp[digit]) % mod;
                }
            }

            dp = next;
        }

        return dp.reduce((sum, count) => (sum + count) % mod, 0);
    }
}