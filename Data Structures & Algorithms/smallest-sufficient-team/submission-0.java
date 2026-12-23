class Solution {
    public int[] smallestSufficientTeam(String[] req_skills, List<List<String>> people) {
        int n = req_skills.length;
        int m = people.size();

        Map<String, Integer> skillMap = new HashMap<>();

        for (int i = 0; i < n; i++) {
            skillMap.put(req_skills[i], i);
        }

        int[] personMask = new int[m];

        for (int i = 0; i < m; i++) {
            for (String skill : people.get(i)) {
                personMask[i] |= 1 << skillMap.get(skill);
            }
        }

        int size = 1 << n;

        List<Integer>[] dp = new List[size];
        dp[0] = new ArrayList<>();

        for (int i = 0; i < m; i++) {
            int skills = personMask[i];

            if (skills == 0) {
                continue;
            }

            for (int mask = 0; mask < size; mask++) {
                if (dp[mask] == null) {
                    continue;
                }

                int newMask = mask | skills;

                if (newMask == mask) {
                    continue;
                }

                List<Integer> team = new ArrayList<>(dp[mask]);
                team.add(i);

                if (dp[newMask] == null || team.size() < dp[newMask].size()) {
                    dp[newMask] = team;
                }
            }
        }

        return dp[size - 1].stream().mapToInt(Integer::intValue).toArray();
    }
}