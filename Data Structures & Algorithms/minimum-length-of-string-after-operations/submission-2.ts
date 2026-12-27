class Solution {
    minimumLength(s: string): number {
        const freq = new Array(26).fill(0);

        for (const ch of s) {
            freq[ch.charCodeAt(0) - 97]++;
        }

        let result = 0;

        for (const count of freq) {
            if (count === 0) continue;
            result += count % 2 === 0 ? 2 : 1;
        }

        return result;
    }
}