class Solution {
    countSteppingNumbers(low, high) {
        const MOD = 1000000007;

        const count = (s) => {
            const n = s.length;
            const memo = Array.from({ length: n }, () =>
                Array.from({ length: 10 }, () => new Array(2).fill(-1))
            );

            const dfs = (pos, prev, started, tight) => {
                if (pos === n) return started ? 1 : 0;

                if (!tight && started && memo[pos][prev][1] !== -1) {
                    return memo[pos][prev][1];
                }

                let limit = tight ? Number(s[pos]) : 9;
                let result = 0;

                for (let d = 0; d <= limit; d++) {
                    const nextTight = tight && d === limit;

                    if (!started && d === 0) {
                        result = (result + dfs(pos + 1, 0, false, nextTight)) % MOD;
                    } else if (!started || Math.abs(d - prev) === 1) {
                        result = (result + dfs(pos + 1, d, true, nextTight)) % MOD;
                    }
                }

                if (!tight && started) {
                    memo[pos][prev][1] = result;
                }

                return result;
            };

            return dfs(0, 0, false, true);
        };

        const subtractOne = (s) => {
            const arr = s.split('');
            let i = arr.length - 1;

            while (i >= 0 && arr[i] === '0') {
                arr[i] = '9';
                i--;
            }

            if (i >= 0) {
                arr[i] = String(Number(arr[i]) - 1);
            }

            return arr.join('').replace(/^0+/, '') || '0';
        };

        const a = count(high);
        const b = count(subtractOne(low));

        return (a - b + MOD) % MOD;
    }
}
