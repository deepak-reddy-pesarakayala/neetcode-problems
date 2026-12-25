func maxDepth(s string) int {
    depth, ans := 0, 0

    for i := 0; i < len(s); i++ {
        if s[i] == '(' {
            depth++
            if depth > ans {
                ans = depth
            }
        } else if s[i] == ')' {
            depth--
        }
    }

    return ans
}