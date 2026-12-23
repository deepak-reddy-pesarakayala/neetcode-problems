class Solution {
    tallestBillboard(rods) {
        const dp = new Map();
        dp.set(0, 0);

        for (const rod of rods) {
            const next = new Map(dp);

            for (const [diff, height] of dp) {
                const newDiff1 = diff + rod;

                next.set(
                    newDiff1,
                    Math.max(next.get(newDiff1) ?? 0, height)
                );

                const newDiff2 = Math.abs(diff - rod);
                const newHeight = height + Math.min(diff, rod);

                next.set(
                    newDiff2,
                    Math.max(next.get(newDiff2) ?? 0, newHeight)
                );
            }

            dp.clear();

            for (const [diff, height] of next) {
                dp.set(diff, height);
            }
        }

        return dp.get(0);
    }
}
