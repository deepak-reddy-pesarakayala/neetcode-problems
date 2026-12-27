class Solution {
    fun minMoves(notes: IntArray): Int {
        var left = notes[0] - 4
        var right = notes[0]
        var moves = 0

        for (i in 1 until notes.size) {
            val newLeft = maxOf(left, notes[i] - 4)
            val newRight = minOf(right, notes[i])

            if (newLeft > newRight) {
                moves++
                left = notes[i] - 4
                right = notes[i]
            } else {
                left = newLeft
                right = newRight
            }
        }

        return moves
    }
}