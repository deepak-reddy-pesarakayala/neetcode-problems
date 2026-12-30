func minimizeArrayValue(nums []int) int {
    var sum int64
    ans := int64(0)

    for i, num := range nums {
        sum += int64(num)

        avg := (sum + int64(i)) / int64(i+1)

        if avg > ans {
            ans = avg
        }
    }

    return int(ans)
}