class Solution {
    jobScheduling(startTime: number[], endTime: number[], profit: number[]): number {
        const n = startTime.length;

        const jobs = startTime.map((start, i) => [
            start,
            endTime[i],
            profit[i]
        ]);

        jobs.sort((a, b) => a[1] - b[1]);

        const ends = jobs.map(job => job[1]);
        const dp = new Array(n + 1).fill(0);

        for (let i = 1; i <= n; i++) {
            const [start, end, money] = jobs[i - 1];

            let left = 0;
            let right = i - 1;

            while (left < right) {
                const mid = Math.floor((left + right) / 2);

                if (ends[mid] <= start) {
                    left = mid + 1;
                } else {
                    right = mid;
                }
            }

            const previous = ends[left] <= start ? left + 1 : left;

            dp[i] = Math.max(dp[i - 1], dp[previous] + money);
        }

        return dp[n];
    }
}