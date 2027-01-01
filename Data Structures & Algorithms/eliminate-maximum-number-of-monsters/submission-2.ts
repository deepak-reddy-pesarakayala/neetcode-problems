class Solution {
    eliminateMaximum(dist: number[], speed: number[]): number {
        const arrival: number[] = [];

        for (let i = 0; i < dist.length; i++) {
            arrival.push(Math.ceil(dist[i] / speed[i]));
        }

        arrival.sort((a, b) => a - b);

        for (let i = 0; i < arrival.length; i++) {
            if (arrival[i] <= i) {
                return i;
            }
        }

        return arrival.length;
    }
}