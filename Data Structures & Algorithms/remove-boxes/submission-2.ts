class Solution {
    removeBoxes(boxes: number[]): number {
        const n = boxes.length;

        const memo: number[][][] = Array.from(
            { length: n },
            () => Array.from(
                { length: n },
                () => new Array(n + 1).fill(0)
            )
        );

        const dp = (l: number, r: number, k: number): number => {
            if (l > r) return 0;

            if (memo[l][r][k] !== 0) {
                return memo[l][r][k];
            }

            let right = r;
            let count = k;

            while (right > l && boxes[right] === boxes[right - 1]) {
                right--;
                count++;
            }

            let result =
                dp(l, right - 1, 0) + (count + 1) * (count + 1);

            for (let i = l; i < right; i++) {
                if (boxes[i] === boxes[right]) {
                    result = Math.max(
                        result,
                        dp(l, i, count + 1) +
                        dp(i + 1, right - 1, 0)
                    );
                }
            }

            memo[l][r][k] = result;
            return result;
        };

        return dp(0, n - 1, 0);
    }
}