class Solution {
    minMoves(notes: number[]): number {
        const n = notes.length;
        let dp = new Map<number, number>();

        for (let start = notes[0] - 4; start <= notes[0]; start++) {
            dp.set(start, 0);
        }

        for (let i = 1; i < n; i++) {
            const next = new Map<number, number>();

            for (const [left, cost] of dp) {
                if (notes[i] >= left && notes[i] <= left + 4) {
                    next.set(left, Math.min(next.get(left) ?? Infinity, cost));
                } else {
                    for (let newLeft = notes[i] - 4; newLeft <= notes[i]; newLeft++) {
                        next.set(
                            newLeft,
                            Math.min(next.get(newLeft) ?? Infinity, cost + 1)
                        );
                    }
                }
            }

            dp = next;
        }

        return Math.min(...dp.values());
    }
}