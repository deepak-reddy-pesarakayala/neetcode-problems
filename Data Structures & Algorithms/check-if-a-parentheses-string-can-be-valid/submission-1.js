class Solution {
    canBeValid(s, locked) {
        const n = s.length;

        if (n % 2 !== 0) {
            return false;
        }

        let balance = 0;

        for (let i = 0; i < n; i++) {
            if (locked[i] === '0' || s[i] === '(') {
                balance++;
            } else {
                balance--;
            }

            if (balance < 0) {
                return false;
            }
        }

        balance = 0;

        for (let i = n - 1; i >= 0; i--) {
            if (locked[i] === '0' || s[i] === ')') {
                balance++;
            } else {
                balance--;
            }

            if (balance < 0) {
                return false;
            }
        }

        return true;
    }
}