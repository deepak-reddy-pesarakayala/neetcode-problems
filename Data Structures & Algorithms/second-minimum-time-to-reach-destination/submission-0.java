class Solution {
    public int secondMinimum(int n, int[][] edges, int time, int change) {
        List<List<Integer>> adj = new ArrayList<>(n + 1);
        for (int i = 0; i <= n; i++) {
            adj.add(new ArrayList<>());
        }
        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            adj.get(u).add(v);
            adj.get(v).add(u);
        }

        long inf = Long.MAX_VALUE;
        long[] first = new long[n + 1];
        long[] second = new long[n + 1];
        Arrays.fill(first, inf);
        Arrays.fill(second, inf);
        first[1] = 0L;

        PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        pq.offer(new long[]{0L, 1L});

        while (!pq.isEmpty()) {
            long[] curr = pq.poll();
            long t = curr[0];
            int u = (int) curr[1];

            if (t > second[u]) {
                continue;
            }
            if (u == n && second[n] != inf) {
                return (int) second[n];
            }

            long cycle = t / change;
            long dep = (cycle % 2 == 0) ? t : (cycle + 1L) * change;
            long nextTime = dep + time;

            for (int v : adj.get(u)) {
                if (nextTime < first[v]) {
                    second[v] = first[v];
                    first[v] = nextTime;
                    pq.offer(new long[]{nextTime, v});
                } else if (nextTime > first[v] && nextTime < second[v]) {
                    second[v] = nextTime;
                    pq.offer(new long[]{nextTime, v});
                }
            }
        }

        return (int) second[n];
    }
}