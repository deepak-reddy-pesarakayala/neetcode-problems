class Solution {
    public int magnificentSets(int n, int[][] edges) {
        @SuppressWarnings("unchecked")
        java.util.List<Integer>[] adj = new java.util.ArrayList[n + 1];
        for (int i = 1; i <= n; i++) {
            adj[i] = new java.util.ArrayList<>();
        }
        for (int[] e : edges) {
            adj[e[0]].add(e[1]);
            adj[e[1]].add(e[0]);
        }

        boolean[] visited = new boolean[n + 1];
        int totalGroups = 0;

        for (int i = 1; i <= n; i++) {
            if (visited[i]) {
                continue;
            }
            java.util.List<Integer> component = new java.util.ArrayList<>();
            java.util.Queue<Integer> q = new java.util.ArrayDeque<>();
            visited[i] = true;
            q.offer(i);

            while (!q.isEmpty()) {
                int u = q.poll();
                component.add(u);
                for (int v : adj[u]) {
                    if (!visited[v]) {
                        visited[v] = true;
                        q.offer(v);
                    }
                }
            }

            int compMax = maxGroupsForComponent(component, adj, n);
            if (compMax == -1) {
                return -1;
            }
            totalGroups += compMax;
        }

        return totalGroups;
    }

    private int maxGroupsForComponent(java.util.List<Integer> component, java.util.List<Integer>[] adj, int n) {
        int best = -1;
        int[] dist = new int[n + 1];

        for (int start : component) {
            java.util.Arrays.fill(dist, 0);
            java.util.Queue<Integer> q = new java.util.ArrayDeque<>();
            dist[start] = 1;
            q.offer(start);
            int minD = 1;
            int maxD = 1;
            boolean valid = true;

            while (!q.isEmpty() && valid) {
                int u = q.poll();
                int du = dist[u];
                for (int v : adj[u]) {
                    if (dist[v] == 0) {
                        dist[v] = du + 1;
                        if (dist[v] > maxD) {
                            maxD = dist[v];
                        }
                        q.offer(v);
                    } else if (Math.abs(dist[v] - du) != 1) {
                        valid = false;
                        break;
                    }
                }
            }

            if (!valid) {
                return -1;
            }

            int groups = maxD - minD + 1;
            if (groups > best) {
                best = groups;
            }
        }

        return best;
    }
}