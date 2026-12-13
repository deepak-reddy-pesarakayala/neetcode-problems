func minSteps(n int) int {
    ans := 0

    for i := 2; i*i <= n; i++ {
        for n%i == 0 {
            ans += i
            n /= i
        }
    }

    if n > 1 {
        ans += n
    }

    return ans
}