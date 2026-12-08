class Solution {
    countOrders(n: number): number {
        const mod = 1000000007;
        let result = 1;

        for (let i = 1; i <= n; i++) {
            const choices = (2 * i * (2 * i - 1)) / 2;
            result = (result * choices) % mod;
        }

        return result;
    }
}