func areAlmostEqual(s1 string, s2 string) bool {
    first, second := -1, -1

    for i := 0; i < len(s1); i++ {
        if s1[i] != s2[i] {
            if first == -1 {
                first = i
            } else if second == -1 {
                second = i
            } else {
                return false
            }
        }
    }

    if first == -1 {
        return true
    }

    if second == -1 {
        return false
    }

    return s1[first] == s2[second] &&
        s1[second] == s2[first]
}