func minimumSteps(s string) int64 {
    ones := int64(0)
    moves := int64(0)

    for i := 0; i < len(s); i++ {
        if s[i] == '1' {
            ones++
        } else {
            moves += ones
        }
    }

    return moves
}