class Solution {
    public int minMoves(int[] notes) {
        int moves = 0;
        int min = notes[0];
        int max = notes[0];

        for (int i = 1; i < notes.length; i++) {
            int newMin = Math.min(min, notes[i]);
            int newMax = Math.max(max, notes[i]);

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