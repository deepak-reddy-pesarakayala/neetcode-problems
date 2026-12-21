class Solution {
    findRotateSteps(ring, key) {
        const m = ring.length;
        const n = key.length;

        let dp = new Array(m).fill(Infinity);
        dp[0] = 0;

        for (let j = 0; j < n; j++) {
            const next = new Array(m).fill(Infinity);

            for (let i = 0; i < m; i++) {
                if (dp[i] === Infinity) continue;

                for (let pos = 0; pos < m; pos++) {
                    if (ring[pos] !== key[j]) continue;

                    const diff = Math.abs(pos - i);
                    const distance = Math.min(diff, m - diff);

                    next[pos] = Math.min(
                        next[pos],
                        dp[i] + distance + 1
                    );
                }
            }

            dp = next;
        }

        return Math.min(...dp);
    }
}
