var Solution = function() {};

Solution.prototype.lenLongestFibSubseq = function(arr) {
    const n = arr.length;
    const map = new Map();

    for (let i = 0; i < n; i++) {
        map.set(arr[i], i);
    }

    const dp = Array.from({ length: n }, () => Array(n).fill(2));
    let maxLen = 0;

    for (let j = 0; j < n; j++) {
        for (let k = j + 1; k < n; k++) {
            const prev = arr[k] - arr[j];

            if (prev < arr[j] && map.has(prev)) {
                const i = map.get(prev);

                dp[j][k] = dp[i][j] + 1;
                maxLen = Math.max(maxLen, dp[j][k]);
            }
        }
    }

    return maxLen >= 3 ? maxLen : 0;
};
