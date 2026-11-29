class Solution {
    private static final int[][] DIRS = {
        {-1, 0}, {1, 0}, {0, -1}, {0, 1}
    };

    public int minDays(int[][] grid) {
        int m = grid.length;
        int n = grid[0].length;

        if (countIslands(grid, m, n) != 1) {
            return 0;
        }

        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 1) {
                    grid[r][c] = 0;
                    int islands = countIslands(grid, m, n);
                    grid[r][c] = 1;

                    if (islands != 1) {
                        return 1;
                    }
                }
            }
        }

        return 2;
    }

    private int countIslands(int[][] grid, int m, int n) {
        boolean[][] visited = new boolean[m][n];
        int count = 0;

        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 1 && !visited[r][c]) {
                    count++;
                    dfs(grid, visited, r, c, m, n);
                }
            }
        }

        return count;
    }

    private void dfs(int[][] grid, boolean[][] visited, int r, int c, int m, int n) {
        if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] == 0 || visited[r][c]) {
            return;
        }
        visited[r][c] = true;
        for (int[] dir : DIRS) {
            dfs(grid, visited, r + dir[0], c + dir[1], m, n);
        }
    }
}