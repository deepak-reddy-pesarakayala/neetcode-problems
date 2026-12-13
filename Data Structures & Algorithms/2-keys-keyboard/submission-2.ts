class Solution {
    minSteps(n: number): number {
        let answer = 0;

        for (let i = 2; i <= n; i++) {
            while (n % i === 0) {
                answer += i;
                n /= i;
            }
        }

        return answer;
    }
}