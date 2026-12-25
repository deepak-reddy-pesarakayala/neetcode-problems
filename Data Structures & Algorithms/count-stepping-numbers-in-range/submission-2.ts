class Solution {
    countSteppingNumbers(low: string, high: string): number {
        const MOD = 1000000007;

        const subtractOne = (s: string): string => {
            const arr = s.split("");
            let i = arr.length - 1;

            while (i >= 0 && arr[i] === "0") {
                arr[i] = "9";
                i--;
            }

            if (i >= 0) {
                arr[i] = String(Number(arr[i]) - 1);
            }

            if (arr[0] === "0" && arr.length > 1) {
                arr.shift();
            }

            return arr.join("");
        };

        const countUpTo = (limit: string): number => {
            const n = limit.length;
            const memo = new Map<string, number>();

            const dfs = (
                pos: number,
                prev: number,
                tight: boolean,
                started: boolean
            ): number => {
                if (pos === n) {
                    return started ? 1 : 0;
                }

                const key = `${pos},${prev},${tight},${started}`;

                if (memo.has(key)) {
                    return memo.get(key)!;
                }

                const maxDigit = tight ? Number(limit[pos]) : 9;
                let result = 0;

                for (let digit = 0; digit <= maxDigit; digit++) {
                    const nextTight = tight && digit === maxDigit;

                    if (!started && digit === 0) {
                        result += dfs(pos + 1, -1, nextTight, false);
                    } else if (
                        !started ||
                        Math.abs(digit - prev) === 1
                    ) {
                        result += dfs(
                            pos + 1,
                            digit,
                            nextTight,
                            true
                        );
                    }

                    result %= MOD;
                }

                memo.set(key, result);
                return result;
            };

            return dfs(0, -1, true, false);
        };

        const belowLow = subtractOne(low);

        return (
            (countUpTo(high) - countUpTo(belowLow) + MOD) % MOD
        );
    }
}