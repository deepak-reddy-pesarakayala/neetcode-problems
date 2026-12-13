func maxAlternatingSum(nums []int) int64 {
    even := int64(0)
    odd := int64(0)

    for _, num := range nums {
        x := int64(num)

        newEven := max(even, odd+x)
        newOdd := max(odd, even-x)

        even = newEven
        odd = newOdd
    }

    return even
}