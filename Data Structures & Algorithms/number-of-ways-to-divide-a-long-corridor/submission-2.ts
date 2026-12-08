class Solution {
    numberOfWays(corridor: string): number {
        const mod = 1000000007;
        let seats = 0;
        let plants = 0;
        let answer = 1;

        for (const ch of corridor) {
            if (ch === 'S') {
                seats++;

                if (seats > 2 && seats % 2 === 1) {
                    answer = (answer * (plants + 1)) % mod;
                    plants = 0;
                }
            } else if (seats >= 2 && seats % 2 === 0) {
                plants++;
            }
        }

        return seats === 0 || seats % 2 !== 0 ? 0 : answer;
    }
}