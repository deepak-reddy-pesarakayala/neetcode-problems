class Solution {
    canTraverseAllPairs(nums: number[]): boolean {
        const n = nums.length;

        if (n === 1) return true;
        if (nums.includes(1)) return false;

        const maxVal = Math.max(...nums);
        const spf = Array.from({ length: maxVal + 1 }, (_, i) => i);

        for (let i = 2; i * i <= maxVal; i++) {
            if (spf[i] === i) {
                for (let j = i * i; j <= maxVal; j += i) {
                    if (spf[j] === j) spf[j] = i;
                }
            }
        }

        const parent = Array.from({ length: n }, (_, i) => i);
        const size = Array(n).fill(1);

        const find = (x: number): number => {
            while (parent[x] !== x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        };

        const union = (a: number, b: number): void => {
            let pa = find(a);
            let pb = find(b);

            if (pa === pb) return;

            if (size[pa] < size[pb]) {
                [pa, pb] = [pb, pa];
            }

            parent[pb] = pa;
            size[pa] += size[pb];
        };

        const factorOwner = new Map<number, number>();

        for (let i = 0; i < n; i++) {
            let value = nums[i];

            while (value > 1) {
                const factor = spf[value];

                if (factorOwner.has(factor)) {
                    union(i, factorOwner.get(factor)!);
                } else {
                    factorOwner.set(factor, i);
                }

                while (value % factor === 0) {
                    value /= factor;
                }
            }
        }

        const root = find(0);

        for (let i = 1; i < n; i++) {
            if (find(i) !== root) return false;
        }

        return true;
    }
}