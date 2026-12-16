class Solution {
    countVowelPermutation(n: number): number {
        const mod = 1000000007;

        let a = 1, e = 1, i = 1, o = 1, u = 1;

        for (let j = 2; j <= n; j++) {
            const na = (e + i + u) % mod;
            const ne = (a + i) % mod;
            const ni = (e + o) % mod;
            const no = i % mod;
            const nu = (i + o) % mod;

            a = na;
            e = ne;
            i = ni;
            o = no;
            u = nu;
        }

        return (a + e + i + o + u) % mod;
    }
}
