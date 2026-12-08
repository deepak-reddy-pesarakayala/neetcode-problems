func numberOfWays(corridor string) int {
    const mod = 1000000007

    seats := 0
    ways := 1
    plants := 0

    for i := 0; i < len(corridor); i++ {
        if corridor[i] == 'S' {
            seats++

            if seats > 2 && seats%2 == 1 {
                ways = ways * (plants + 1) % mod
                plants = 0
            }
        } else if seats >= 2 && seats%2 == 0 {
            plants++
        }
    }

    if seats == 0 || seats%2 != 0 {
        return 0
    }

    return ways
}