class Solution {
    maxSumDistinctTriplet(x: number[], y: number[]): number {
        const maxValues = new Map<number, number>();

        for (let i = 0; i < x.length; i++) {
            maxValues.set(
                x[i],
                Math.max(maxValues.get(x[i]) ?? 0, y[i])
            );
        }

        const values = Array.from(maxValues.values());

        if (values.length < 3) return -1;

        values.sort((a, b) => b - a);

        return values[0] + values[1] + values[2];
    }
}