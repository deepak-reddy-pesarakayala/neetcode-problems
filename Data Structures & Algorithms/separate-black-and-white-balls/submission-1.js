class Solution {
    minimumSteps(s) {
        let blackCount = 0;
        let swaps = 0;

        for (const ch of s) {
            if (ch === '1') {
                blackCount++;
            } else {
                swaps += blackCount;
            }
        }

        return swaps;
    }
}