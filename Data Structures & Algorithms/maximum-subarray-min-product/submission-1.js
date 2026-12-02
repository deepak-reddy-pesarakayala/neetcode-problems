var Solution = function() {};

Solution.prototype.maxSumMinProduct = function(nums) {
    const MOD = 1000000007n;
    const n = nums.length;

    const prefix = Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }

    const stack = [];
    let answer = 0n;

    for (let i = 0; i <= n; i++) {
        while (
            stack.length > 0 &&
            (i === n || nums[stack[stack.length - 1]] >= nums[i])
        ) {
            const index = stack.pop();
            const left = stack.length > 0 ? stack[stack.length - 1] : -1;

            const sum = prefix[i] - prefix[left + 1];
            const product = BigInt(nums[index]) * BigInt(sum);

            if (product > answer) {
                answer = product;
            }
        }

        stack.push(i);
    }

    return Number(answer % MOD);
};