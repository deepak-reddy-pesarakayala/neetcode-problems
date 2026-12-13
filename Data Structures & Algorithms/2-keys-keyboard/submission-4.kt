class Solution {
    fun minSteps(n: Int): Int {
        var num = n
        var result = 0
        var divisor = 2

        while (num > 1) {
            while (num % divisor == 0) {
                result += divisor
                num /= divisor
            }
            divisor++
        }

        return result
    }
}