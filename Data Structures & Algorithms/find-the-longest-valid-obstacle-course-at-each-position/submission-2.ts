class Solution {
    longestObstacleCourseAtEachPosition(obstacles: number[]): number[] {
        const tails: number[] = [];
        const answer: number[] = [];

        for (const height of obstacles) {
            let left = 0;
            let right = tails.length;

            while (left < right) {
                const mid = Math.floor((left + right) / 2);

                if (tails[mid] <= height) {
                    left = mid + 1;
                } else {
                    right = mid;
                }
            }

            answer.push(left + 1);
            tails[left] = height;
        }

        return answer;
    }
}
