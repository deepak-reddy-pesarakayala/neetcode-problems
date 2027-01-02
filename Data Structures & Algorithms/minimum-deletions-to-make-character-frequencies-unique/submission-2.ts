class Solution {
    minDeletions(s: string): number {
        const freq = new Array(26).fill(0);

        for (const ch of s) {
            freq[ch.charCodeAt(0) - 97]++;
        }

        freq.sort((a, b) => b - a);

        let deletions = 0;
        let maxAllowed = s.length;

        for (const count of freq) {
            if (count === 0) continue;

            const allowed = Math.min(count, maxAllowed);

            deletions += count - allowed;
            maxAllowed = Math.max(0, allowed - 1);
        }

        return deletions;
    }
}
