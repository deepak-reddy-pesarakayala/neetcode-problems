class Solution {
    maxScore(nums: number[]): number {
        const n = nums.length;
        const memo = new Map<number, number>();

        const gcd = (a: number, b: number): number => {
            while (b !== 0) {
                const temp = b;
                b = a % b;
                a = temp;
            }
            return a;
        };

        const dfs = (mask: number): number => {
            if (mask === (1 << n) - 1) return 0;
            if (memo.has(mask)) return memo.get(mask)!;

            const operation = mask.toString(2).replace(/0/g, "").length / 2 + 1;
            let best = 0;

            for (let i = 0; i < n; i++) {
                if (mask & (1 << i)) continue;

                for (let j = i + 1; j < n; j++) {
                    if (mask & (1 << j)) continue;

                    const newMask = mask | (1 << i) | (1 << j);
                    const score = operation * gcd(nums[i], nums[j]) + dfs(newMask);

                    best = Math.max(best, score);
                }
            }

            memo.set(mask, best);
            return best;
        };

        return dfs(0);
    }
}
