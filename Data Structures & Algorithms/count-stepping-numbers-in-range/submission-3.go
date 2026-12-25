const mod int64 = 1000000007

func countSteppingNumbers(low string, high string) int {
    return int((countUpTo(high) - countUpTo(low) + isStepping(low) + mod) % mod)
}

func countUpTo(s string) int64 {
    n := len(s)
    memo := make([][][]int64, n)

    for i := range memo {
        memo[i] = make([][]int64, 11)
        for j := range memo[i] {
            memo[i][j] = make([]int64, 2)
            memo[i][j][0] = -1
            memo[i][j][1] = -1
        }
    }

    var dfs func(int, int, int, bool, bool) int64

    dfs = func(pos, prev, tight int, started, dummy bool) int64 {
        if pos == n {
            if started {
                return 1
            }
            return 0
        }

        // Use the memoized states only after a number has started.
        if started && memo[pos][prev][tight] != -1 {
            return memo[pos][prev][tight]
        }

        limit := 9
        if tight == 1 {
            limit = int(s[pos] - '0')
        }

        var ans int64

        for d := 0; d <= limit; d++ {
            nextTight := 0
            if tight == 1 && d == limit {
                nextTight = 1
            }

            if !started && d == 0 {
                ans = (ans + dfs(pos+1, 10, nextTight, false, false)) % mod
            } else if !started || abs(prev-d) == 1 {
                ans = (ans + dfs(pos+1, d, nextTight, true, false)) % mod
            }
        }

        if started {
            memo[pos][prev][tight] = ans
        }

        return ans
    }

    return dfs(0, 10, 1, false, false)
}

func isStepping(s string) int64 {
    for i := 1; i < len(s); i++ {
        if abs(int(s[i]-'0')-int(s[i-1]-'0')) != 1 {
            return 0
        }
    }
    return 1
}

func abs(x int) int {
    if x < 0 {
        return -x
    }
    return x
}