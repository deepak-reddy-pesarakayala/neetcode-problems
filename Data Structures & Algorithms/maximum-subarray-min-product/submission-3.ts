class Solution {
    maxSumMinProduct(nums: number[]): number {
        const n = nums.length;
        const mod = 1000000007n;
        const prefix = new Array<bigint>(n + 1).fill(0n);

        for (let i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + BigInt(nums[i]);
        }

        const left = new Array(n).fill(-1);
        const right = new Array(n).fill(n);
        const stack: number[] = [];

        for (let i = 0; i < n; i++) {
            while (stack.length && nums[stack[stack.length - 1]] >= nums[i]) {
                stack.pop();
            }
            left[i] = stack.length ? stack[stack.length - 1] : -1;
            stack.push(i);
        }

        stack.length = 0;

        for (let i = n - 1; i >= 0; i--) {
            while (stack.length && nums[stack[stack.length - 1]] >= nums[i]) {
                stack.pop();
            }
            right[i] = stack.length ? stack[stack.length - 1] : n;
            stack.push(i);
        }

        let answer = 0n;

        for (let i = 0; i < n; i++) {
            const sum = prefix[right[i]] - prefix[left[i] + 1];
            const product = BigInt(nums[i]) * sum;
            answer = answer > product ? answer : product;
        }

        return Number(answer % mod);
    }
}