var Solution = function() {};

Solution.prototype.minOperations = function(nums) {
    const n = nums.length;
    let operations = 0;

    for (let i = 0; i <= n - 3; i++) {
        if (nums[i] === 0) {
            nums[i] ^= 1;
            nums[i + 1] ^= 1;
            nums[i + 2] ^= 1;
            operations++;
        }
    }

    for (let i = n - 2; i < n; i++) {
        if (nums[i] === 0) return -1;
    }

    return operations;
};