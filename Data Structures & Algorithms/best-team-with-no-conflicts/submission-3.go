func bestTeamScore(scores []int, ages []int) int {
    n := len(scores)

    type Player struct {
        age   int
        score int
    }

    players := make([]Player, n)
    for i := 0; i < n; i++ {
        players[i] = Player{ages[i], scores[i]}
    }

    sort.Slice(players, func(i, j int) bool {
        if players[i].age == players[j].age {
            return players[i].score < players[j].score
        }
        return players[i].age < players[j].age
    })

    dp := make([]int, n)
    ans := 0

    for i := 0; i < n; i++ {
        dp[i] = players[i].score

        for j := 0; j < i; j++ {
            if players[j].score <= players[i].score {
                dp[i] = max(dp[i], dp[j]+players[i].score)
            }
        }

        ans = max(ans, dp[i])
    }

    return ans
}