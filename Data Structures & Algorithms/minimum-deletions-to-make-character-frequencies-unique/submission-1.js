class Solution {
    minDeletions(s) {
        const freq = new Array(26).fill(0);

        for (const ch of s) {
            freq[ch.charCodeAt(0) - 97]++;
        }

        const used = new Set();
        let deletions = 0;

        for (let count of freq) {
            while (count > 0 && used.has(count)) {
                count--;
                deletions++;
            }

            if (count > 0) {
                used.add(count);
            }
        }

        return deletions;
    }
}