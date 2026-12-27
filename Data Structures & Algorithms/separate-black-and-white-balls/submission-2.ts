class Solution {
    minimumSteps(s: string): number {
        let blackCount = 0;
        let moves = 0;

        for (let i = 0; i < s.length; i++) {
            if (s[i] === '1') {
                blackCount++;
            } else {
                moves += blackCount;
            }
        }

        return moves;
    }
}