class Solution {
    smallestSufficientTeam(req_skills, people) {
        const n = req_skills.length;
        const skillMap = new Map();

        for (let i = 0; i < n; i++) {
            skillMap.set(req_skills[i], i);
        }

        const masks = people.map(person => {
            let mask = 0;

            for (const skill of person) {
                mask |= (1 << skillMap.get(skill));
            }

            return mask;
        });

        const target = (1 << n) - 1;
        const dp = new Array(1 << n).fill(null);
        dp[0] = [];

        for (let i = 0; i < people.length; i++) {
            for (let mask = 0; mask <= target; mask++) {
                if (dp[mask] === null) continue;

                const newMask = mask | masks[i];

                if (newMask === mask) continue;

                const team = [...dp[mask], i];

                if (dp[newMask] === null ||
                    team.length < dp[newMask].length) {
                    dp[newMask] = team;
                }
            }
        }

        return dp[target];
    }
}
