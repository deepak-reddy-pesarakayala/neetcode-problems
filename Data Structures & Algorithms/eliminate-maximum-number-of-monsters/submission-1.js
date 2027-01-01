class Solution {
    eliminateMaximum(dist, speed) {
        const n = dist.length;
        const times = [];

        for (let i = 0; i < n; i++) {
            times.push(Math.ceil(dist[i] / speed[i]));
        }

        times.sort((a, b) => a - b);

        for (let i = 0; i < n; i++) {
            if (times[i] <= i) {
                return i;
            }
        }

        return n;
    }
}