func canBeValid(s string, locked string) bool {
    n := len(s)

    if n%2 != 0 {
        return false
    }

    balance := 0

    for i := 0; i < n; i++ {
        if locked[i] == '0' || s[i] == '(' {
            balance++
        } else {
            balance--
        }

        if balance < 0 {
            return false
        }
    }

    balance = 0

    for i := n - 1; i >= 0; i-- {
        if locked[i] == '0' || s[i] == ')' {
            balance++
        } else {
            balance--
        }

        if balance < 0 {
            return false
        }
    }

    return true
}