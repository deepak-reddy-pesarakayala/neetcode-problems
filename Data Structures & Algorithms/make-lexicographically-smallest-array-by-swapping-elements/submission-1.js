class Solution {
    lexicographicallySmallestArray(nums, limit) {
        const arr = nums.map((value, index) => [value, index]);
        arr.sort((a, b) => a[0] - b[0]);

        const result = new Array(nums.length);
        let i = 0;

        while (i < arr.length) {
            let j = i + 1;

            while (j < arr.length && arr[j][0] - arr[j - 1][0] <= limit) {
                j++;
            }

            const group = arr.slice(i, j);
            const indices = group.map(x => x[1]).sort((a, b) => a - b);

            for (let k = 0; k < group.length; k++) {
                result[indices[k]] = group[k][0];
            }

            i = j;
        }

        return result;
    }
}