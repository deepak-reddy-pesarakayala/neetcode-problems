class Solution {
    canReach(s: string, minJump: number, maxJump: number): boolean {
        const n = s.length;
        const dp = new Array(n).fill(false);
        dp[0] = true;

        let reachable = 0;

        for (let i = 1; i < n; i++) {
            const add = i - minJump;
            const remove = i - maxJump - 1;

            if (add >= 0 && dp[add]) {
                reachable++;
            }

            if (remove >= 0 && dp[remove]) {
                reachable--;
            }

            dp[i] = s[i] === '0' && reachable > 0;
        }

        return dp[n - 1];
    }
}