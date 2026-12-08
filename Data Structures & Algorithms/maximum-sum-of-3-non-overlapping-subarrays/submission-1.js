var Solution = function() {};

Solution.prototype.maxSumOfThreeSubarrays = function(nums, k) {
    const n = nums.length;
    const m = n - k + 1;
    const sums = Array(m).fill(0);

    let windowSum = 0;

    for (let i = 0; i < n; i++) {
        windowSum += nums[i];

        if (i >= k) {
            windowSum -= nums[i - k];
        }

        if (i >= k - 1) {
            sums[i - k + 1] = windowSum;
        }
    }

    const left = Array(m).fill(0);
    const right = Array(m).fill(0);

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

    let answer = [];
    let maxTotal = -Infinity;

    for (let mid = k; mid < m - k; mid++) {
        const first = left[mid - k];
        const third = right[mid + k];

        const total = sums[first] + sums[mid] + sums[third];

        if (total > maxTotal) {
            maxTotal = total;
            answer = [first, mid, third];
        }
    }

    return answer;
};