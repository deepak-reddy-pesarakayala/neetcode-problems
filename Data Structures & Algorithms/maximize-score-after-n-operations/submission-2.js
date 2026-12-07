var Solution = function() {};

Solution.prototype.maxScore = function(nums) {
    const n = nums.length;
    const memo = new Map();

    const gcd = (a, b) => {
        while (b !== 0) {
            [a, b] = [b, a % b];
        }
        return a;
    };

    const dfs = (mask, op) => {
        if (op > n / 2) return 0;
        if (memo.has(mask)) return memo.get(mask);

        let best = 0;

        for (let i = 0; i < n; i++) {
            if (mask & (1 << i)) continue;

            for (let j = i + 1; j < n; j++) {
                if (mask & (1 << j)) continue;

                const newMask = mask | (1 << i) | (1 << j);
                const score = op * gcd(nums[i], nums[j]) + dfs(newMask, op + 1);

                best = Math.max(best, score);
            }
        }

        memo.set(mask, best);
        return best;
    };

    return dfs(0, 1);
};