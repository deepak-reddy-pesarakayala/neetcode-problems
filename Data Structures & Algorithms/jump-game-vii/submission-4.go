func canReach(s string, minJump int, maxJump int) bool {
    n := len(s)
    dp := make([]bool, n)
    dp[0] = true

    reachable := 0

    for i := 1; i < n; i++ {
        if i-minJump >= 0 && dp[i-minJump] {
            reachable++
        }

        if i-maxJump-1 >= 0 && dp[i-maxJump-1] {
            reachable--
        }

        if s[i] == '0' && reachable > 0 {
            dp[i] = true
        }
    }

    return dp[n-1]
}