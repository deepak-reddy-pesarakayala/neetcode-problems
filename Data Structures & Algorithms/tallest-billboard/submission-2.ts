class Solution {
    tallestBillboard(rods: number[]): number {
        const dp = new Map<number, number>();
        dp.set(0, 0);

        for (const rod of rods) {
            const next = new Map(dp);

            for (const [diff, height] of dp) {
                const newDiff = diff + rod;
                next.set(newDiff, Math.max(next.get(newDiff) ?? 0, height));

                const otherDiff = Math.abs(diff - rod);
                const newHeight = height + Math.min(diff, rod);

                next.set(
                    otherDiff,
                    Math.max(next.get(otherDiff) ?? 0, newHeight)
                );
            }

            dp.clear();
            for (const [d, h] of next) {
                dp.set(d, h);
            }
        }

        return dp.get(0) ?? 0;
    }
}