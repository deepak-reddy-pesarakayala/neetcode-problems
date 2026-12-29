func maxTurbulenceSize(arr []int) int {
    n := len(arr)
    inc, dec := 1, 1
    ans := 1

    for i := 1; i < n; i++ {
        if arr[i] > arr[i-1] {
            inc = dec + 1
            dec = 1
        } else if arr[i] < arr[i-1] {
            dec = inc + 1
            inc = 1
        } else {
            inc = 1
            dec = 1
        }

        if inc > ans {
            ans = inc
        }
        if dec > ans {
            ans = dec
        }
    }

    return ans
}