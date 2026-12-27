class Solution {
    canConstruct(s: string, k: number): boolean {
        if (s.length < k) return false;

        const freq = new Array(26).fill(0);

        for (const ch of s) {
            freq[ch.charCodeAt(0) - 97]++;
        }

        let oddCount = 0;

        for (const count of freq) {
            if (count % 2 !== 0) {
                oddCount++;
            }
        }

        return oddCount <= k;
    }
}