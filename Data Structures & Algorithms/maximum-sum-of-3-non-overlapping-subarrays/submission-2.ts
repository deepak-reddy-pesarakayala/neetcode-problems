class Solution {
    maxSumOfThreeSubarrays(nums: number[], k: number): number[] {
        const n = nums.length;
        const m = n - k + 1;
        const sums = new Array(m).fill(0);

        let sum = 0;

        for (let i = 0; i < n; i++) {
            sum += nums[i];

            if (i >= k) {
                sum -= nums[i - k];
            }

            if (i >= k - 1) {
                sums[i - k + 1] = sum;
            }
        }

        const left = new Array(m).fill(0);
        const right = new Array(m).fill(0);

        let best = 0;

        for (let i = 0; i < m; i++) {
            if (sums[i] > sums[best]) {
                best = i;
            }
            left[i] = best;
        }

        best = m - 1;

        for (let i = m - 1; i >= 0; i--) {
            if (sums[i] >= sums[best]) {
                best = i;
            }
            right[i] = best;
        }

        let answer = [0, 0, 0];
        let maxTotal = 0;

        for (let mid = k; mid < m - k; mid++) {
            const l = left[mid - k];
            const r = right[mid + k];

            const total = sums[l] + sums[mid] + sums[r];

            if (total > maxTotal) {
                maxTotal = total;
                answer = [l, mid, r];
            }
        }

        return answer;
    }
}