func isScramble(s1 string, s2 string) bool {
    n := len(s1)

    if n != len(s2) {
        return false
    }

    memo := make(map[[3]int]bool)
    seen := make(map[[3]int]bool)

    var dfs func(int, int, int) bool

    dfs = func(i, j, length int) bool {
        key := [3]int{i, j, length}

        if seen[key] {
            return memo[key]
        }

        seen[key] = true

        if s1[i:i+length] == s2[j:j+length] {
            memo[key] = true
            return true
        }

        count := [26]int{}

        for k := 0; k < length; k++ {
            count[s1[i+k]-'a']++
            count[s2[j+k]-'a']--
        }

        for _, v := range count {
            if v != 0 {
                memo[key] = false
                return false
            }
        }

        for k := 1; k < length; k++ {
            if dfs(i, j, k) &&
                dfs(i+k, j+k, length-k) {
                memo[key] = true
                return true
            }

            if dfs(i, j+length-k, k) &&
                dfs(i+k, j, length-k) {
                memo[key] = true
                return true
            }
        }

        memo[key] = false
        return false
    }

    return dfs(0, 0, n)
}