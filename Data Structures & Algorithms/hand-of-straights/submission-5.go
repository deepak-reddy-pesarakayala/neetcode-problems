func isNStraightHand(hand []int, groupSize int) bool {
    if len(hand)%groupSize != 0 {
        return false
    }

    sort.Ints(hand)

    freq := make(map[int]int)

    for _, card := range hand {
        freq[card]++
    }

    for _, card := range hand {
        if freq[card] == 0 {
            continue
        }

        for j := 0; j < groupSize; j++ {
            if freq[card+j] == 0 {
                return false
            }
            freq[card+j]--
        }
    }

    return true
}