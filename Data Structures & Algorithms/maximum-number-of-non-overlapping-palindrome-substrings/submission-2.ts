class Solution {
    maxPalindromes(s: string, k: number): number {
        const n = s.length;
        const dp = new Array(n + 1).fill(0);

        for (let i = 0; i < n; i++) {
            dp[i + 1] = Math.max(dp[i + 1], dp[i]);

            for (let len = k; len <= k + 1; len++) {
                const left = i - len + 1;
                if (left < 0) continue;

                let l = left;
                let r = i;
                let isPalindrome = true;

                while (l < r) {
                    if (s[l] !== s[r]) {
                        isPalindrome = false;
                        break;
                    }
                    l++;
                    r--;
                }

                if (isPalindrome) {
                    dp[i + 1] = Math.max(dp[i + 1], dp[left] + 1);
                }
            }
        }

        return dp[n];
    }
}
