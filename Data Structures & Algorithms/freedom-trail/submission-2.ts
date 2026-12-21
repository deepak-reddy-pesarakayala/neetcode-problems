class Solution {
    findRotateSteps(ring: string, key: string): number {
        const n = ring.length;
        let dp = new Array(n).fill(Infinity);

        dp[0] = 0;

        for (const ch of key) {
            const next = new Array(n).fill(Infinity);

            for (let i = 0; i < n; i++) {
                if (ring[i] !== ch) continue;

                for (let j = 0; j < n; j++) {
                    if (dp[j] === Infinity) continue;

                    const diff = Math.abs(i - j);
                    const steps = Math.min(diff, n - diff);

                    next[i] = Math.min(
                        next[i],
                        dp[j] + steps + 1
                    );
                }
            }

            dp = next;
        }

        return Math.min(...dp);
    }
}