func countVowelPermutation(n int) int {
    const mod = 1000000007

    a, e, i, o, u := int64(1), int64(1), int64(1), int64(1), int64(1)

    for length := 2; length <= n; length++ {
        na := (e + i + u) % mod
        ne := (a + i) % mod
        ni := (e + o) % mod
        no := i % mod
        nu := (i + o) % mod

        a, e, i, o, u = na, ne, ni, no, nu
    }

    return int((a + e + i + o + u) % mod)
}
