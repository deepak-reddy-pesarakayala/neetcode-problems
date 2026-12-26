class Solution {
    minMoves(notes) {
        let moves = 0;
        let min = notes[0];
        let max = notes[0];

        for (let i = 1; i < notes.length; i++) {
            const newMin = Math.min(min, notes[i]);
            const newMax = Math.max(max, notes[i]);

            if (newMax - newMin > 4) {
                moves++;
                min = notes[i];
                max = notes[i];
            } else {
                min = newMin;
                max = newMax;
            }
        }

        return moves;
    }
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { Solution };
}