class Solution {
    maxScore(cardPoints: number[], k: number): number {
        const n = cardPoints.length;
        let total = 0;

        for (const point of cardPoints) {
            total += point;
        }

        if (k === n) return total;

        const windowSize = n - k;
        let windowSum = 0;

        for (let i = 0; i < windowSize; i++) {
            windowSum += cardPoints[i];
        }

        let minSum = windowSum;

        for (let i = windowSize; i < n; i++) {
            windowSum += cardPoints[i] - cardPoints[i - windowSize];
            minSum = Math.min(minSum, windowSum);
        }

        return total - minSum;
    }
}
