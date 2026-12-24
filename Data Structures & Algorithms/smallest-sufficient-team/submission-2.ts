class Solution {
    smallestSufficientTeam(req_skills: string[], people: string[][]): number[] {
        const n = req_skills.length;
        const skillMap = new Map<string, number>();

        for (let i = 0; i < n; i++) {
            skillMap.set(req_skills[i], i);
        }

        const masks: number[] = [];

        for (const person of people) {
            let mask = 0;

            for (const skill of person) {
                mask |= 1 << skillMap.get(skill)!;
            }

            masks.push(mask);
        }

        const size = 1 << n;
        const dp: (number[] | null)[] = new Array(size).fill(null);

        dp[0] = [];

        for (let i = 0; i < people.length; i++) {
            const next = dp.slice();

            for (let mask = 0; mask < size; mask++) {
                if (dp[mask] === null) continue;

                const newMask = mask | masks[i];

                if (newMask === mask) continue;

                const candidate = [...dp[mask]!, i];

                if (
                    next[newMask] === null ||
                    candidate.length < next[newMask]!.length
                ) {
                    next[newMask] = candidate;
                }
            }

            for (let mask = 0; mask < size; mask++) {
                dp[mask] = next[mask];
            }
        }

        return dp[size - 1]!;
    }
}