class Solution {
    isNStraightHand(hand: number[], groupSize: number): boolean {
        if (hand.length % groupSize !== 0) return false;

        const freq = new Map<number, number>();

        for (const card of hand) {
            freq.set(card, (freq.get(card) ?? 0) + 1);
        }

        hand.sort((a, b) => a - b);

        for (const card of hand) {
            const count = freq.get(card) ?? 0;

            if (count === 0) continue;

            for (let i = 0; i < groupSize; i++) {
                const current = card + i;
                const currentCount = freq.get(current) ?? 0;

                if (currentCount === 0) return false;

                freq.set(current, currentCount - 1);
            }
        }

        return true;
    }
}