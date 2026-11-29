class Solution {
    minDays(grid: number[][]): number {
        const m = grid.length;
        const n = grid[0].length;
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

        const countIslands = (): number => {
            const visited = Array.from({ length: m }, () => Array(n).fill(false));
            let count = 0;

            for (let i = 0; i < m; i++) {
                for (let j = 0; j < n; j++) {
                    if (grid[i][j] === 0 || visited[i][j]) continue;

                    count++;
                    const stack: number[][] = [[i, j]];
                    visited[i][j] = true;

                    while (stack.length) {
                        const [r, c] = stack.pop()!;

                        for (const [dr, dc] of dirs) {
                            const nr = r + dr;
                            const nc = c + dc;

                            if (
                                nr >= 0 && nr < m &&
                                nc >= 0 && nc < n &&
                                grid[nr][nc] === 1 &&
                                !visited[nr][nc]
                            ) {
                                visited[nr][nc] = true;
                                stack.push([nr, nc]);
                            }
                        }
                    }
                }
            }

            return count;
        };

        if (countIslands() !== 1) return 0;

        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (grid[i][j] === 1) {
                    grid[i][j] = 0;

                    if (countIslands() !== 1) return 1;

                    grid[i][j] = 1;
                }
            }
        }

        return 2;
    }
}