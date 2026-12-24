func checkPartitioning(s string) bool {
    n := len(s)

    isPal := make([][]bool, n)
    for i := range isPal {
        isPal[i] = make([]bool, n)
    }

    for i := n - 1; i >= 0; i-- {
        for j := i; j < n; j++ {
            if s[i] == s[j] && (j-i <= 2 || isPal[i+1][j-1]) {
                isPal[i][j] = true
            }
        }
    }

    for i := 0; i < n-2; i++ {
        if !isPal[0][i] {
            continue
        }

        for j := i + 1; j < n-1; j++ {
            if isPal[i+1][j] && isPal[j+1][n-1] {
                return true
            }
        }
    }

    return false
}