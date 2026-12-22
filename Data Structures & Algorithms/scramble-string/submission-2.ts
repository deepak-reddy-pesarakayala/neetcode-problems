class Solution {
    isScramble(s1: string, s2: string): boolean {
        const n = s1.length;
        const memo = new Map<string, boolean>();

        const dfs = (i: number, j: number, len: number): boolean => {
            const key = `${i},${j},${len}`;

            if (memo.has(key)) return memo.get(key)!;

            const a = s1.substring(i, i + len);
            const b = s2.substring(j, j + len);

            if (a === b) return true;

            const count = new Array(26).fill(0);

            for (let k = 0; k < len; k++) {
                count[s1.charCodeAt(i + k) - 97]++;
                count[s2.charCodeAt(j + k) - 97]--;
            }

            if (count.some(x => x !== 0)) {
                memo.set(key, false);
                return false;
            }

            for (let k = 1; k < len; k++) {
                if (
                    dfs(i, j, k) &&
                    dfs(i + k, j + k, len - k)
                ) {
                    memo.set(key, true);
                    return true;
                }

                if (
                    dfs(i, j + len - k, k) &&
                    dfs(i + k, j, len - k)
                ) {
                    memo.set(key, true);
                    return true;
                }
            }

            memo.set(key, false);
            return false;
        };

        return dfs(0, 0, n);
    }
}