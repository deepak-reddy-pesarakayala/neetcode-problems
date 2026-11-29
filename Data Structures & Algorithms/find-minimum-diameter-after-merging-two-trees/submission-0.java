class Solution {
    public int minimumDiameterAfterMerge(int[][] edges1, int[][] edges2) {
        int n = edges1.length + 1;
        int m = edges2.length + 1;

        int d1 = treeDiameter(n, edges1);
        int d2 = treeDiameter(m, edges2);

        int combined = (d1 + 1) / 2 + (d2 + 1) / 2 + 1;
        return Math.max(Math.max(d1, d2), combined);
    }

    private int treeDiameter(int n, int[][] edges) {
        if (n <= 1) {
            return 0;
        }

        java.util.List<java.util.List<Integer>> adj = new java.util.ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            adj.add(new java.util.ArrayList<>());
        }
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }

        int[] firstPass = bfsFarthest(n, adj, 0);
        int[] secondPass = bfsFarthest(n, adj, firstPass[0]);
        return secondPass[1];
    }

    private int[] bfsFarthest(int n, java.util.List<java.util.List<Integer>> adj, int start) {
        int[] dist = new int[n];
        java.util.Arrays.fill(dist, -1);
        dist[start] = 0;

        java.util.Queue<Integer> queue = new java.util.ArrayDeque<>();
        queue.offer(start);

        int farthestNode = start;
        int maxDist = 0;

        while (!queue.isEmpty()) {
            int curr = queue.poll();
            int currDist = dist[curr];
            if (currDist > maxDist) {
                maxDist = currDist;
                farthestNode = curr;
            }
            for (int next : adj.get(curr)) {
                if (dist[next] == -1) {
                    dist[next] = currDist + 1;
                    queue.offer(next);
                }
            }
        }

        return new int[]{farthestNode, maxDist};
    }
}