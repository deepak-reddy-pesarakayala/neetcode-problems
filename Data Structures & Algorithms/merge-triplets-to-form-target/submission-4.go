func mergeTriplets(triplets [][]int, target []int) bool {
    a, b, c := false, false, false

    for _, t := range triplets {
        if t[0] > target[0] || t[1] > target[1] || t[2] > target[2] {
            continue
        }

        if t[0] == target[0] {
            a = true
        }

        if t[1] == target[1] {
            b = true
        }

        if t[2] == target[2] {
            c = true
        }
    }

    return a && b && c
}