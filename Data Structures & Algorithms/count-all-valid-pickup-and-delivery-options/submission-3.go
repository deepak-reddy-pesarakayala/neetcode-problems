func countOrders(n int) int {
    const mod int64 = 1000000007
    ans := int64(1)

    for i := 1; i <= n; i++ {
        ans = ans * int64(i) * int64(2*i-1) % mod
    }

    return int(ans)
}