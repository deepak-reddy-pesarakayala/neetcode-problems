func minMoves(notes []int) int {
    moves := 0
    minQ := []int{}
    maxQ := []int{}

    for _, note := range notes {
        for len(minQ) > 0 && minQ[len(minQ)-1] > note {
            minQ = minQ[:len(minQ)-1]
        }
        minQ = append(minQ, note)

        for len(maxQ) > 0 && maxQ[len(maxQ)-1] < note {
            maxQ = maxQ[:len(maxQ)-1]
        }
        maxQ = append(maxQ, note)

        if maxQ[0]-minQ[0] > 4 {
            moves++
            minQ = []int{note}
            maxQ = []int{note}
        }
    }

    return moves
}