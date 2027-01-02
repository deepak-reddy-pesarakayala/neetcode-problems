class Solution {
    public int[] lexicographicallySmallestArray(int[] nums, int limit) {
        int n = nums.length;
        int[] sorted = nums.clone();
        Arrays.sort(sorted);

        Map<Integer, Queue<Integer>> groups = new HashMap<>();
        int group = 0;

        groups.put(group, new LinkedList<>());
        groups.get(group).offer(sorted[0]);

        for (int i = 1; i < n; i++) {
            if ((long) sorted[i] - sorted[i - 1] > limit) {
                group++;
                groups.put(group, new LinkedList<>());
            }
            groups.get(group).offer(sorted[i]);
        }

        Map<Integer, Integer> valueGroup = new HashMap<>();

        group = 0;
        valueGroup.put(sorted[0], group);

        for (int i = 1; i < n; i++) {
            if ((long) sorted[i] - sorted[i - 1] > limit) {
                group++;
            }
            valueGroup.put(sorted[i], group);
        }

        int[] result = new int[n];

        for (int i = 0; i < n; i++) {
            int g = valueGroup.get(nums[i]);
            result[i] = groups.get(g).poll();
        }

        return result;
    }
}